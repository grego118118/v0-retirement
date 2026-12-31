// Extra end-to-end test, only with a fresh disposable loopback PostgreSQL
// server configured for TLS and the SQL fixture roles. Never use hosted URLs.
// No HTTP request is sent: the real POST handler receives an in-memory Request.
import assert from "node:assert/strict"
import { randomUUID } from "node:crypto"
import { Pool } from "pg"
import { POST } from "../app/api/calculator-reviews/route"

async function main() {
  const bootstrapUrl = new URL(process.env.MASSPENSION_LOCAL_REVIEW_TEST_URL || "invalid:")
  assert.equal(bootstrapUrl.protocol, "postgresql:")
  assert.equal(bootstrapUrl.hostname, "127.0.0.1")
  assert.equal(bootstrapUrl.username, "review_test_admin")
  assert.equal(bootstrapUrl.pathname, "/postgres")
  assert.ok(bootstrapUrl.port && !bootstrapUrl.search && !bootstrapUrl.hash && !bootstrapUrl.password)
  assert.equal(process.env.MASSPENSION_REVIEW_DATABASE_URL, undefined, "refuse inherited live credentials")
  const p = new URL(bootstrapUrl)
  p.pathname = "/masspension_reviews_only"
  p.username = "review_fixture_app"
  p.password = "fictional-local-only"
  p.search = "?sslmode=verify-full"
  const prior = process.env
  process.env = { ...prior, VERCEL_ENV: "production", NEXT_PUBLIC_MASSPENSION_REVIEWS_ENABLED: "true",
    MASSPENSION_REVIEWS_ENABLED: "true", MASSPENSION_REVIEW_DATABASE_URL: p.toString(),
    MASSPENSION_REVIEW_RATE_KEY: Buffer.alloc(32, 9).toString("base64url") }
  // A fresh window may be required after the concurrency test fills the global
  // bucket. Use a fresh fixture database or clear only its quota as local admin.
  const adminUrl = new URL(bootstrapUrl); adminUrl.pathname = "/masspension_reviews_only"
  const admin = new Pool({ connectionString: adminUrl.toString(), max: 1 })
  try {
    const fixture = await admin.query("SELECT current_user AS who, current_database() AS db")
    assert.deepEqual(fixture.rows[0], { who: "review_test_admin", db: "masspension_reviews_only" })
    await admin.query("DELETE FROM masspension_reviews.review_quota")
    const TLSProbe = new Pool({connectionString:p.toString(), ssl:{rejectUnauthorized:true}, max:1})
    try { assert.equal((await TLSProbe.query("SELECT current_user AS who")).rows[0].who,"review_fixture_app") }
    finally { await TLSProbe.end() }
    const id = randomUUID()
    const input = { id, rating: 1, comment: "Fictional Group 2 test", publicationConsent: false, usedCalculator: true, website: "" }
    const req = (data: unknown, host="https://masspension.com", ip="192.0.2.50") => new Request("https://masspension.com/api/calculator-reviews", {
      method: "POST", headers: { origin: host, "content-type":"application/json", "x-vercel-forwarded-for":ip },
      body: JSON.stringify(data),
    })
    process.env.VERCEL_ENV = "preview"
    assert.equal((await POST(req(input))).status,503)
    process.env.VERCEL_ENV = "production"
    assert.equal((await POST(req(input,"https://example.invalid"))).status,403)
    assert.equal((await POST(req({...input,comment:"my pension was 500"}))).status,400)
    const hi = {...input,id:randomUUID(),rating:5}
    assert.equal((await POST(req(input))).status,202)
    assert.equal((await POST(req(hi,undefined,"192.0.2.51"))).status,202)
    assert.deepEqual((await admin.query("SELECT rating,comment,publication_consent,moderation_status FROM masspension_reviews.calculator_reviews WHERE id=ANY($1::uuid[]) ORDER BY rating",[[id,hi.id]])).rows,[1,5].map(rating=>({rating,comment:input.comment,publication_consent:false,moderation_status:"pending"})))
    const blockedIds: string[] = []
    for (const comment of ["call 555 555 5555","sample@example.invalid","my pension was 500"]) {
      for (const rating of [1,5]) {
        const rejectedId = randomUUID()
        blockedIds.push(rejectedId)
        assert.equal((await POST(req({...input,id:rejectedId,rating,comment}))).status,400)
      }
    }
    assert.equal((await admin.query("SELECT count(*)::int AS n FROM masspension_reviews.calculator_reviews WHERE id=ANY($1::uuid[])",[blockedIds])).rows[0].n,0)
    assert.equal((await POST(req(input))).status,202)
    const responses=await Promise.all(Array.from({length:6},()=>POST(req({...input,id:randomUUID()}))))
    assert.equal(responses.filter(r=>r.status===202).length,3)
    assert.equal(responses.filter(r=>r.status===429).length,3)
    const row=(await admin.query("SELECT rating,comment,publication_consent FROM masspension_reviews.calculator_reviews WHERE id=$1",[id])).rows[0]
    assert.deepEqual(row,{rating:1,comment:input.comment,publication_consent:false})
    assert.equal((await admin.query("SELECT count(*)::int AS n FROM masspension_reviews.calculator_reviews WHERE id=$1",[id])).rows[0].n,1)
    console.log("Actual route → TLS-verified PostgreSQL: preview blocked, invalid origin/data rejected, matched 1/5-star Group 2 pending; matched phone/email/pension cases all rejected, ID retry idempotent, durable quota enforced")
  } finally {
    process.env=prior
    await admin.end()
  }
}
main().then(()=>process.exit(0)).catch(error=>{console.error(error.message);process.exit(1)})
