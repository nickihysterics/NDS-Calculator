const test = require("node:test");
const assert = require("node:assert/strict");
const {calculate, decimal} = require("../src/ui/calculator.js");
const cases = require("./calculation_cases.json");
for (const item of cases) test(item.id, () => {
  const result = calculate(item.raw, item.rate);
  assert.deepEqual([result.net, result.gross, result.vat, result.sumNet, result.sumGross].map(value => decimal(value)), item.expected);
});
for (const value of ["NaN", "Infinity", "-1", "1,2,3", "1000000001"]) test(`reject ${value}`, () => {
  assert.throws(() => calculate({gross: value}, "22"));
});
test("reject zero quantity and invalid rate", () => {
  assert.throws(() => calculate({gross: "122", qty: "0"}, "22"));
  assert.throws(() => calculate({gross: "122"}, "101"));
});

test("compare decimal bounds before rounding without floating point", () => {
  for (const gross of ["999999999.99999999", "1000000000.00"]) {
    assert.equal(calculate({gross}, "0").gross, 100000000000n);
  }
  assert.throws(() => calculate({gross: "1000000000.00000001"}, "0"));
  assert.throws(() => calculate({gross: "1", qty: "1000000.00000000001"}, "0"));
  assert.throws(() => calculate({gross: "1"}, "100.000000000000001"));
});
