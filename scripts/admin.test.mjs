import { test } from "node:test";
import assert from "node:assert/strict";
import { readFile } from "node:fs/promises";
import { JSDOM } from "jsdom";
import worker from "../worker/src/index.js";
const admin = "/api/admin/";
const pin = "0" + String(crypto.getRandomValues(new Uint32Array(1))[0] % 100000).padStart(5, "0");
const env = {
  ADMIN_PASSWORD: pin, ADMIN_TOKEN_SECRET: crypto.randomUUID(),
  ADMIN_LIMIT: { limit: async () => ({success: true}) },
};
const login = async (password, config=env) => worker.fetch(new Request("https://example.test" + admin + "login", {
  method:"POST",body:JSON.stringify({password}),
}),config);

test("login preserves a leading zero and issues a non-cacheable signed session", async () => {
  const res = await login(pin);
  assert.equal(res.status,200);
  assert.equal(res.headers.get("cache-control"),"no-store");
  assert.match((await res.json()).token,/^.+\.[a-f0-9]{64}$/);
  for(const bad of [pin.slice(1), Number(pin), pin+"0", "abc123", null]) assert.equal((await login(bad)).status,401);
});
test("missing secrets fail closed, and the rate limiter can reject even a matching PIN",async ()=>{
  for(const k of Object.keys(env)) assert.equal((await login(pin,{...env,[k]:undefined})).status,503);
  assert.equal((await login(pin,{...env,ADMIN_LIMIT:{limit:async()=>({success:false})}})).status,429);
  const r=await worker.fetch(new Request("https://example.test"+admin+"overview"),env);
  assert.equal(r.status,401);
});
test("six slots use one masked input and reject incomplete values without a network call",async(t)=>{
  const dom=new JSDOM(await readFile("admin.html","utf8"),{url:"https://example.test/admin",runScripts:"outside-only"});
  t.after(()=>dom.window.close());
  const w=dom.window,d=w.document;
  w.Intl.DisplayNames=Intl.DisplayNames;
  let calls=0;
  w.fetch=async()=>{calls++;return {status:401,ok:false,json:async()=>({error:"密码不正确"})}};
  w.eval(await readFile("admin.js","utf8"));
  const input=d.querySelector("#admin-password");
  assert.equal(input.type,"password");
  assert.equal(input.maxLength,6);
  assert.equal(input.autocomplete,"current-password");
  input.value="0a24";
  input.dispatchEvent(new w.Event("input"));
  assert.equal(input.value,"024");
  assert.equal(d.querySelector(".pin-slots").textContent,"●●●");
  d.querySelector("form").requestSubmit();
  assert.equal(calls,0);
  assert.equal(input.getAttribute("aria-invalid"),"true");
  input.value=pin;
  input.dispatchEvent(new w.Event("input"));
  d.querySelector("form").requestSubmit();
  await new Promise(resolve=>setImmediate(resolve));
  assert.equal(calls,1);
  assert.equal(input.value,"");
});
