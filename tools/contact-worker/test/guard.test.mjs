import assert from "node:assert/strict";
import { allowedOrigin, readCapped, verifyTurnstile } from "../src/guard.js";
import { FAKE_KEY, GOOD_ANSWER, fakeSiteverify as answer, testEnv } from "./fakes.mjs";

assert.equal(allowedOrigin("https://mediaflowswift.com"), "https://mediaflowswift.com");
assert.equal(allowedOrigin("https://www.mediaflowswift.com"), "https://www.mediaflowswift.com");
assert.equal(allowedOrigin("http://mediaflowswift.com"), "");
assert.equal(allowedOrigin("https://evil.example"), "");
assert.equal(allowedOrigin("http://localhost:4000"), "");
assert.equal(allowedOrigin("http://localhost:4000", { ALLOW_LOCALHOST: "1" }), "http://localhost:4000");
assert.equal(allowedOrigin(null), "");

const small = new Request("https://x/", { method: "POST", body: '{"a":1}' });
assert.equal(await readCapped(small, 100), '{"a":1}');
const big = new Request("https://x/", { method: "POST", body: "x".repeat(101) });
assert.equal(await readCapped(big, 100), null);

const env = testEnv();
const good = answer(GOOD_ANSWER);
assert.equal(await verifyTurnstile("tok", env, "1.2.3.4", good), true);
assert.equal(good.calls[0].init.body.get("secret"), FAKE_KEY);
assert.equal(good.calls[0].init.body.get("remoteip"), "1.2.3.4");

// The proof from LRS-7877: no token, a bad token, or no secret never passes.
assert.equal(await verifyTurnstile("", env, "", good), false);
assert.equal(await verifyTurnstile(undefined, env, "", good), false);
assert.equal(await verifyTurnstile("tok", {}, "", good), false);
assert.equal(await verifyTurnstile("tok", env, "", answer({ success: false })), false);
assert.equal(await verifyTurnstile("tok", env, "", answer({ success: true, hostname: "evil.example" })), false);
assert.equal(await verifyTurnstile("tok", env, "", answer({ success: true, hostname: "mediaflowswift.com", action: "login" })), false);
assert.equal(await verifyTurnstile("tok", env, "", answer({ success: true, hostname: "mediaflowswift.com" })), false);
assert.equal(await verifyTurnstile("tok", env, "", answer({}, false)), false);
assert.equal(await verifyTurnstile("tok", env, "", async () => { throw new Error("down"); }), false);

console.log("guard tests ok");
