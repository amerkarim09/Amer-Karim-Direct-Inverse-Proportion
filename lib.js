// Amer Karim Direct and Inverse Proportion - the constant of proportionality between two quantities, the
// value one takes when the other changes, the unitary method for a price, and the rate that makes two
// deals comparable (no DOM)
(function (root) {
  'use strict';

  function num(v, name) {
    var n = Number(v);
    if (!isFinite(n)) throw new Error(name + ' لازم يكون رقم');
    return n;
  }

  function positive(v, name) {
    var n = num(v, name);
    if (n <= 0) throw new Error(name + ' لازم يكون أكبر من صفر');
    return n;
  }

  function directConstant(x, y) {
    var a = positive(x, 'الكمية الأولى');
    var b = num(y, 'الكمية التانية');
    return { constant: b / a, x: a, y: b, kind: 'تناسب طردي' };
  }

  function inverseConstant(x, y) {
    var a = positive(x, 'الكمية الأولى');
    var b = num(y, 'الكمية التانية');
    return { constant: a * b, x: a, y: b, kind: 'تناسب عكسي' };
  }

  function directValue(o) {
    var k = directConstant(o.x, o.y).constant;
    if (o.newX !== undefined) {
      var nx = num(o.newX, 'الكمية الجديدة');
      return { value: k * nx, constant: k, solved: 'y', input: nx };
    }
    if (o.newY !== undefined) {
      var ny = num(o.newY, 'القيمة الجديدة');
      if (k === 0) throw new Error('الثابت صفر، فمفيش قيمة لـ x');
      return { value: ny / k, constant: k, solved: 'x', input: ny };
    }
    throw new Error('اكتب القيمة الجديدة لـ x أو لـ y');
  }

  function inverseValue(o) {
    var k = inverseConstant(o.x, o.y).constant;
    if (o.newX !== undefined) {
      var nx = positive(o.newX, 'الكمية الجديدة');
      return { value: k / nx, constant: k, solved: 'y', input: nx };
    }
    if (o.newY !== undefined) {
      var ny = num(o.newY, 'القيمة الجديدة');
      if (ny === 0) throw new Error('القيمة الجديدة مش ممكن تكون صفر');
      return { value: k / ny, constant: k, solved: 'x', input: ny };
    }
    throw new Error('اكتب القيمة الجديدة لـ x أو لـ y');
  }

  function unitary(o) {
    var quantity = positive(o.quantity, 'الكمية');
    var price = num(o.price, 'السعر');
    var wanted = positive(o.wanted, 'الكمية المطلوبة');
    var unit = price / quantity;
    return { unitPrice: unit, total: unit * wanted, quantity: quantity, wanted: wanted };
  }

  function compareDeals(deals) {
    if (!Array.isArray(deals) || deals.length < 2) throw new Error('لازم عرضين على الأقل للمقارنة');
    var rows = deals.map(function (d, i) {
      if (!d || typeof d !== 'object') throw new Error('العرض رقم ' + (i + 1) + ' لازم يكون {quantity, price}');
      var q = positive(d.quantity, 'كمية العرض رقم ' + (i + 1));
      var p = num(d.price, 'سعر العرض رقم ' + (i + 1));
      return { quantity: q, price: p, unitPrice: p / q, index: i + 1 };
    });
    var best = rows[0];
    rows.forEach(function (r) { if (r.unitPrice < best.unitPrice) best = r; });
    return { rows: rows, best: best.index, saving: rows[0].unitPrice === best.unitPrice ? 0 : 1 - best.unitPrice / Math.max.apply(null, rows.map(function (r) { return r.unitPrice; })) };
  }

  function scaleUp(o) {
    var from = positive(o.from, 'الكمية المعروفة');
    var to = positive(o.to, 'الكمية المطلوبة');
    var value = num(o.value, 'القيمة المعروفة');
    return { factor: to / from, value: value * to / from };
  }

  var api = {
    directConstant: directConstant,
    inverseConstant: inverseConstant,
    directValue: directValue,
    inverseValue: inverseValue,
    unitary: unitary,
    compareDeals: compareDeals,
    scaleUp: scaleUp
  };

  if (typeof module === 'object' && module.exports) module.exports = api;
  root.Proportion = api;
})(typeof globalThis !== 'undefined' ? globalThis : this);