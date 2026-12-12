# Amer Karim — Direct and Inverse Proportion

Proportion as a working page: the constant that ties two quantities together, the value one of them takes when the
other changes, the unitary method for a price, and the unit price that makes two deals comparable.

Live page: <https://amerkarim09.github.io/Amer-Karim-Direct-Inverse-Proportion/>

Every number on the page comes from `lib.js`, the same file the test suite runs, so the page and the tests
cannot drift apart.

## What it does

- **The constant of proportionality**, k = y/x for direct proportion and k = x × y for inverse, with the kind
  named so the two cannot be confused.
- **The value at a new quantity**, solved for either side: give a new x and get y, or give a new y and get x.
- **The unitary method**: the price of one unit from the price of a known quantity, then the price of the quantity
  wanted.
- **Two deals compared by unit price**, with the cheaper one named and the saving as a percentage, so the answer is
  the one that matters rather than the smaller total.
- **Scaling a recipe** up or down from a known batch, with the factor printed.
- Refusals: a zero or negative quantity where a positive one is needed, a zero divisor, a missing new value, fewer
  than two deals to compare, and text where a number belongs.

## Worked cases

- 4 items cost 10, so k = 2.5 and 6 items cost 15. The same pair read as inverse proportion gives k = 40, so 8
  items would give 5.
- 4 for 10 is 2.5 each and 7 would be 17.5.
- 4 for 10 against 10 for 22: the second is cheaper at 2.2 each, a saving of 12 per cent.
- A recipe for 4 scaled to 6 multiplies every amount by 1.5.

## What it does not do

No graphs of the relationship, no joint or partial variation with three quantities, and no currency conversion:
prices are plain numbers in whatever unit you are working in.

## Why the numbers can be trusted

`lib.js` holds the maths and is loaded by both the page and the suite. The suite checks the constants both ways
round for the same pair, three direct and three inverse continuations including one solved for x, two unitary
calculations including a fractional quantity, the comparison of two deals with the winner and the saving and the
case where the two are equal, scaling up and down, every refusal, and that the file defines its global in a bare
context with no module.

```
npm test
```

## Files

- `lib.js` — the maths, no DOM, works in the page and in Node.
- `index.html` — the page, three sections, Arabic labels, numbers isolated left to right.
- `test/proportion.test.mjs` — the suite.
- `.github/workflows/ci.yml` — runs the suite on Node 18, 20 and 22 and checks the page still loads `lib.js`.

MIT licensed.