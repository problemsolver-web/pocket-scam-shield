const assert=require("assert");const {scoreRisk,verdict}=require("./logic.js");
assert.strictEqual(scoreRisk([]),0);assert.strictEqual(verdict(0),"low");
assert.strictEqual(scoreRisk(["otp","pay"]),6);assert.strictEqual(verdict(6),"high");
assert.strictEqual(verdict(scoreRisk(["urgent"])),"medium");
assert.strictEqual(scoreRisk(["bogus"]),0);console.log("all tests pass");