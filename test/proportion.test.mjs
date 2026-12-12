import { test } from "node:test";
import assert from "node:assert/strict";
import { createRequire } from "node:module";
import vm from "node:vm";
import { readFileSync } from "node:fs";

const require = createRequire(import.meta.url);
const P = require("../lib.js");

const close = (a, b, tol = 1e-12) => assert.ok(Math.abs(a - b) <= tol * Math.max(1, Math.abs(b)), `${a} should be ${b}`);

test("the constant of direct proportion", () => {
  const d = P.directConstant(4, 10);
  close(d.constant, 2.5);
  assert.equal(d.kind, "تناسب طردي");
  close(P.directConstant(2, 5).constant, 2.5);
});

test("the constant of inverse proportion", () => {
  const i = P.inverseConstant(4, 10);
  close(i.constant, 40);
  assert.equal(i.kind, "تناسب عكسي");
  close(P.inverseConstant(8, 5).constant, 40);
});

test("a direct proportion carried to a new value", () => {
  close(P.directValue({ x: 4, y: 10, newX: 6 }).value, 15);
  close(P.directValue({ x: 4, y: 10, newY: 25 }).value, 10);
  close(P.directValue({ x: 2, y: 5, newX: 8 }).value, 20);
});

test("an inverse proportion carried to a new value", () => {
  close(P.inverseValue({ x: 4, y: 10, newX: 8 }).value, 5);
  close(P.inverseValue({ x: 4, y: 10, newY: 5 }).value, 8);
  close(P.inverseValue({ x: 6, y: 4, newX: 3 }).value, 8);
});

test("the unitary method for a price", () => {
  const u = P.unitary({ quantity: 4, price: 10, wanted: 7 });
  close(u.unitPrice, 2.5);
  close(u.total, 17.5);
  const v = P.unitary({ quantity: 1.5, price: 6, wanted: 5 });
  close(v.unitPrice, 4);
  close(v.total, 20);
});

test("two deals compared by unit price", () => {
  const c = P.compareDeals([{ quantity: 4, price: 10 }, { quantity: 10, price: 22 }]);
  close(c.rows[0].unitPrice, 2.5);
  close(c.rows[1].unitPrice, 2.2);
  assert.equal(c.best, 2);
  assert.ok(c.saving > 0);
  assert.equal(P.compareDeals([{ quantity: 2, price: 5 }, { quantity: 4, price: 10 }]).saving, 0);
});

test("scaling a recipe up and down", () => {
  const up = P.scaleUp({ from: 4, to: 6, value: 300 });
  close(up.factor, 1.5);
  close(up.value, 450);
  const down = P.scaleUp({ from: 4, to: 1, value: 300 });
  close(down.value, 75);
});

test("what it refuses, and the global for a bare page", () => {
  assert.throws(() => P.directConstant(0, 10), /أكبر من صفر/);
  assert.throws(() => P.directConstant(4, "abc"), /لازم يكون رقم/);
  assert.throws(() => P.directValue({ x: 4, y: 10 }), /القيمة الجديدة/);
  assert.throws(() => P.inverseValue({ x: 4, y: 10, newX: 0 }), /أكبر من صفر/);
  assert.throws(() => P.inverseValue({ x: 4, y: 10, newY: 0 }), /مش ممكن تكون صفر/);
  assert.throws(() => P.unitary({ quantity: 0, price: 10, wanted: 2 }), /أكبر من صفر/);
  assert.throws(() => P.compareDeals([{ quantity: 4, price: 10 }]), /عرضين على الأقل/);
  assert.throws(() => P.scaleUp({ from: 4, to: 0, value: 10 }), /أكبر من صفر/);

  const code = readFileSync(new URL("../lib.js", import.meta.url), "utf8");
  const box = { Math: Math, Number: Number, Array: Array, isFinite: isFinite };
  box.globalThis = box;
  vm.createContext(box);
  vm.runInContext(code, box);
  assert.equal(typeof box.Proportion.unitary, "function");
  close(box.Proportion.unitary({ quantity: 4, price: 10, wanted: 7 }).total, 17.5);
});