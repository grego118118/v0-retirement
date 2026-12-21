// Run with Node 22.13+ using node --experimental-strip-types scripts_app/check-feedback.mjs
import assert from "node:assert/strict"
import { readFileSync } from "node:fs"
import { stripTypeScriptTypes } from "node:module"
const source = file => stripTypeScriptTypes(readFileSync(new URL("../" + file, import.meta.url), "utf8"))
const moduleURL = js => "data:text/javascript;base64," + Buffer.from(js).toString("base64")
const route = source("app/api/feedback/route.ts").replace("../../../lib/estimate-feedback", moduleURL(source("lib/estimate-feedback.ts")))
const {POST} = await import(moduleURL(route))
process.env.RESEND_API_KEY = "mock"
process.env.VERCEL_ENV = "preview"
let calls = 0
let success = true
global.fetch = async (url, init) => {
  calls++
  assert.equal(url, "https://api.resend.com/emails")
  const body = JSON.parse(init.body)
  assert.deepEqual(body.to, ["hello@gowebautomations.com"])
  assert.equal(body.reply_to, calls === 2 ? "test@example.org" : undefined)
  assert.ok(init.headers["Idempotency-Key"])
  if (!success) throw Error("mock delivery failure")
  return Response.json({id:"test"})
}
async function check(status, change={}, origin="https://www.masspension.com") {
  const body = JSON.stringify({details:"Check the partial service rule.", plan:"MTRS", category:"Calculation", tier:"Tier 2", safe:"on", email:"", source:"", ...change})
  const response = await POST(new Request("https://www.masspension.com/api/feedback", {method:"POST",body,headers:{origin,"content-length":String(Buffer.byteLength(body)),"content-type":"application/json"}}))
  assert.equal(response.status,status)
  assert.deepEqual(await response.json(), {accepted:status===202})
}
await check(503)
process.env.VERCEL_ENV = "production"
await check(403, {}, "https://example.org")
for (const change of [{details:"short"}, {safe:""}, {salary:100}, {plan:"ERS"}, {details:"Born on 01/01/1950"}, {details:"Contact 123-45-6789"}, {source:"https://mass.gov.example.org/test"}, {email:"bad"}]) await check(400,change)
await check(413,{details:"a".repeat(9000)})
assert.equal(calls,0)
await check(202,{source:"https://www.mass.gov/test"})
await check(202,{plan:"Group 4",email:"test@example.org"},"https://masspension.com")
success=false
await check(502)
await check(502)
await check(502)
await check(429)
assert.equal(calls,5)
console.log("Feedback checks passed")
