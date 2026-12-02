// Money-math tests for the Taskmate app.
// They load the real splitEqual function from index.html, so the app and the tests always match.
const { test } = require('node:test');
const assert = require('node:assert');
const fs = require('node:fs');
const path = require('node:path');
const vm = require('node:vm');

const html = fs.readFileSync(path.join(__dirname, '..', 'index.html'), 'utf8');
const found = html.match(/const splitEqual=[\s\S]*?\};\n/);
assert.ok(found, 'splitEqual was not found in index.html');

const sandbox = {};
vm.createContext(sandbox);
vm.runInContext(found[0] + 'this.splitEqual = splitEqual;', sandbox);
// Copy results out of the sandbox so they compare as normal arrays.
const splitEqual = (amount, n) => [...sandbox.splitEqual(amount, n)];

const sum = parts => Math.round(parts.reduce((a, b) => a + b, 0) * 100);

test('splits 10.00 among 3 members with the cent going to the first member', () => {
  assert.deepStrictEqual(splitEqual(10, 3), [3.34, 3.33, 3.33]);
});

test('shares always add back up to the exact total', () => {
  for (const amount of [0.01, 9.99, 24.5, 42, 100.07, 999.99]) {
    for (let n = 1; n <= 7; n++) {
      assert.strictEqual(sum(splitEqual(amount, n)), Math.round(amount * 100), `${amount} / ${n}`);
    }
  }
});

test('one member pays the whole amount', () => {
  assert.deepStrictEqual(splitEqual(55.5, 1), [55.5]);
});

test('a zero amount gives zero shares', () => {
  assert.deepStrictEqual(splitEqual(0, 4), [0, 0, 0, 0]);
});
