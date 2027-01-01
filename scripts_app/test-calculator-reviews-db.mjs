// Disposable PostgreSQL integration test. Explicit loopback URL required.
// Run only against a fresh local test server; CREATE DATABASE/ROLE is intentional.
import assert from "node:assert/strict"
import { randomUUID, createHash } from "node:crypto"
import { readFile } from "node:fs/promises"
import pg from "pg"
const { Pool } = pg

const url = new URL(process.env.MASSPENSION_LOCAL_REVIEW_TEST_URL || "invalid:")
assert.equal(url.protocol, "postgresql:")
assert.equal(url.hostname, "127.0.0.1")
assert.equal(url.username, "review_test_admin")
assert.equal(url.pathname, "/postgres")
assert.ok(url.port && !url.search && !url.hash && !url.password, "explicit localhost test port only")
const bootstrap = new Pool({ connectionString: url.toString(), max: 1 })
let admin, apps = [], moderator, outsider
const DB = "masspension_reviews_only"
const u = (user, db=DB) => {
  const local = new URL(url)
  local.username = user
  local.pathname = "/" + db
  return new Pool({ connectionString: local.toString(), max: 8 })
}
const key = n => createHash("sha256").update("fictional-network-" + n).digest("hex")
async function denied(action, code="42501") {
  await assert.rejects(action, error => error.code === code)
}
try {
  // Refuse to reuse an existing database: the test has destructive fixture setup.
  assert.equal((await bootstrap.query("SELECT 1 FROM pg_database WHERE datname=$1", [DB])).rowCount, 0)
  await bootstrap.query("CREATE DATABASE masspension_reviews_only")
  admin = u("review_test_admin")
  await admin.query(await readFile(new URL("./calculator-reviews-setup.sql", import.meta.url), "utf8"))
  await admin.query("CREATE ROLE review_fixture_app LOGIN; GRANT masspension_review_app TO review_fixture_app; CREATE ROLE review_fixture_moderator LOGIN; GRANT masspension_review_moderator TO review_fixture_moderator; CREATE ROLE review_fixture_outsider LOGIN")
  apps = [u("review_fixture_app"),u("review_fixture_app"),u("review_fixture_app")]
  moderator = u("review_fixture_moderator")
  outsider = u("review_fixture_outsider")
  await denied(outsider.query("SELECT 1"))
  assert.equal((await apps[0].query("SELECT current_user AS who")).rows[0].who, "review_fixture_app")
  await denied(apps[0].query("SELECT * FROM masspension_reviews.calculator_reviews"))
  await denied(apps[0].query("SELECT * FROM masspension_reviews.moderation_queue"))
  await denied(apps[0].query("SELECT * FROM masspension_reviews.review_quota"))
  await denied(apps[0].query("DELETE FROM masspension_reviews.calculator_reviews"))
  await denied(apps[0].query("SELECT masspension_reviews.remove_review($1::uuid)", [randomUUID()]))
  await denied(moderator.query("SELECT * FROM masspension_reviews.review_quota"))
  await denied(moderator.query("UPDATE masspension_reviews.calculator_reviews SET rating=5"))
  await denied(moderator.query("SELECT masspension_reviews.submit_review(0::bigint,$1::text,$2::uuid,1::smallint,'test',true)", [key(1), randomUUID()]))
  console.log("Separate login roles: no app read/moderation or moderator submission/quota access; outsider cannot connect")
  // Leave enough of the current fixed window for deterministic concurrency test.
  let t = (await admin.query("SELECT floor(extract(epoch FROM statement_timestamp())/600)::bigint AS bucket, mod(floor(extract(epoch FROM statement_timestamp()))::bigint,600) AS elapsed")).rows[0]
  if (Number(t.elapsed) > 575) {
    await new Promise(r => setTimeout(r, (602-Number(t.elapsed))*1000))
    t = (await admin.query("SELECT floor(extract(epoch FROM statement_timestamp())/600)::bigint AS bucket")).rows[0]
  }
  const bucket = Number(t.bucket)
  const ids = Array.from({length:12},()=>randomUUID())
  const submit = async (i, digest, id, consent=true, b=bucket, rating=1) =>
    (await apps[i%apps.length].query("SELECT masspension_reviews.submit_review($1::bigint,$2::text,$3::uuid,$4::smallint,$5::text,$6::boolean) AS outcome", [b,digest,id,rating,"Fictional Group 2 feedback",consent])).rows[0].outcome
  assert.equal(await submit(0,key(0),randomUUID(),true,bucket-1),"stale")
  assert.equal(await submit(0,key(0),randomUUID(),true,bucket+1),"stale")
  assert.equal(await submit(0,"bad-key",randomUUID()),"invalid")
  await admin.query("INSERT INTO masspension_reviews.review_quota(bucket,client_key,hits) VALUES($1,$2,1)",[bucket-1,key(9999)])
  const same = await Promise.all(ids.map((id,i)=>submit(i,key(1),id,i%2===0)))
  assert.equal(same.filter(x=>x==="accepted").length,5)
  assert.equal(same.filter(x=>x==="limited").length,7)
  assert.equal((await admin.query("SELECT count(*)::int AS n FROM masspension_reviews.review_quota WHERE bucket<$1",[bucket])).rows[0].n,0)
  const retry = randomUUID()
  assert.equal(await submit(0,key(2),retry,false),"accepted")
  assert.equal(await submit(1,key(2),retry,false),"accepted")
  assert.equal((await moderator.query("SELECT count(*)::int AS n FROM masspension_reviews.moderation_queue WHERE id=$1",[retry])).rows[0].n,1)
  const many = await Promise.all(Array.from({length:110},(_,i)=>submit(i,key(10+i),randomUUID())))
  assert.equal(many.filter(x=>x==="accepted").length,93)
  assert.equal(many.filter(x=>x==="limited").length,17)
  assert.equal((await admin.query("SELECT hits FROM masspension_reviews.review_quota WHERE client_key='global'")).rows[0].hits,100)
  assert.ok((await admin.query("SELECT count(*)::int AS n FROM masspension_reviews.review_quota")).rows[0].n <= 101)
  console.log("Concurrent multi-pool PostgreSQL quota: 5 per network, 100 global, idempotent row, stale/invalid buckets fail closed and expired keys deleted")
  const list=(await moderator.query("SELECT id,rating,publication_consent FROM masspension_reviews.moderation_queue WHERE moderation_status='pending' ORDER BY submitted_at")).rows
  const consented=list.filter(r=>r.publication_consent)
  const privateRow=list.find(r=>!r.publication_consent)
  const mod=async (id,decision,reason=null)=>(await moderator.query("SELECT masspension_reviews.moderate_review($1,$2,$3) AS done",[id,decision,reason])).rows[0].done
  assert.equal(await mod(privateRow.id,"approve"),false)
  assert.equal(consented[0].rating,1)
  assert.equal(await mod(consented[0].id,"approve"),true)
  assert.equal(await mod(consented[1].id,"reject","privacy"),true)
  assert.equal((await moderator.query("SELECT 1 FROM masspension_reviews.moderation_queue WHERE id=$1",[consented[1].id])).rowCount,0)
  assert.equal(await mod(consented[2].id,"reject","spam"),true)
  assert.equal((await moderator.query("SELECT comment FROM masspension_reviews.moderation_queue WHERE id=$1",[consented[2].id])).rows[0].comment,"")
  assert.equal(await mod(consented[3].id,"reject","negative"),false)
  assert.equal((await moderator.query("SELECT masspension_reviews.remove_review($1) AS done",[retry])).rows[0].done,true)
  await admin.query("UPDATE masspension_reviews.calculator_reviews SET submitted_at=now()-interval '366 days' WHERE id=$1",[consented[0].id])
  await admin.query("UPDATE masspension_reviews.calculator_reviews SET moderated_at=now()-interval '31 days' WHERE id=$1",[consented[2].id])
  await admin.query("UPDATE masspension_reviews.calculator_reviews SET submitted_at=now()-interval '91 days' WHERE id=$1",[consented[3].id])
  await admin.query("INSERT INTO masspension_reviews.review_quota(bucket,client_key,hits) VALUES($1,$2,1)",[bucket-1,key(9000)])
  const purge=(await moderator.query("SELECT * FROM masspension_reviews.purge_expired()")).rows[0]
  assert.equal(Number(purge.reviews_removed),3)
  assert.equal(Number(purge.quota_buckets_removed),1)
  console.log("Neutral moderation: consent required, 1-star approved, privacy delete, spam text erased, sentiment rejection refused, receipt removal, 90/30/365-day purge")
  // Matched low/high ratings follow the identical neutral path, on fixture only.
  await admin.query("DELETE FROM masspension_reviews.review_quota")
  const lo=randomUUID(), hi=randomUUID()
  assert.equal(await submit(0,key(600),lo,true,bucket,1),"accepted")
  assert.equal(await submit(1,key(601),hi,true,bucket,5),"accepted")
  const before=(await moderator.query("SELECT rating,comment,publication_consent,moderation_status FROM masspension_reviews.moderation_queue WHERE id=ANY($1::uuid[]) ORDER BY rating",[[lo,hi]])).rows
  assert.deepEqual(before,[1,5].map(rating=>({rating,comment:"Fictional Group 2 feedback",publication_consent:true,moderation_status:"pending"})))
  assert.equal(await mod(lo,"approve"),true)
  assert.equal(await mod(hi,"approve"),true)
  assert.deepEqual((await moderator.query("SELECT rating,moderation_status FROM masspension_reviews.moderation_queue WHERE id=ANY($1::uuid[]) ORDER BY rating",[[lo,hi]])).rows,[1,5].map(rating=>({rating,moderation_status:"approved"})))
  console.log("Matched fictional Group 2 one-star and five-star submissions both entered pending and received identical approval path")

} finally {
  await Promise.all([admin,...apps,moderator,outsider].filter(Boolean).map(p=>p.end()))
  await bootstrap.end()
}
