import assert from "node:assert/strict";
import { test } from "node:test";
import { isValidMsisdn } from "../dist/payouts/msisdn.js";

test("accepts exactly ten numeric digits, including a leading zero", () => {
  assert.equal(isValidMsisdn("0341234567"), true);
  assert.equal(isValidMsisdn("0321234567"), true);
});

test("rejects malformed MSISDN values", () => {
  for (const value of ["341234567", "03412345678", "034123456a", "+261341234567", "", 341234567]) {
    assert.equal(isValidMsisdn(value), false);
  }
});
