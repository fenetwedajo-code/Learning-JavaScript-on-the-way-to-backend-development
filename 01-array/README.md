# 01-arrays

## My Notes

### Array basics

An array is an ordered list of values stored in a single variable. Each value is called an element, and each one has a numbered position called an index , starting from 0.

```js
const products = ["laptop", "mouse", "keyboard"];
```

// index: 0 1 2

**Index:** counting starts at (0). the last element is at index(array.length-1)

```js
const products = ["laptop", "mouse", "keyboard"];

console.log(products[0]);
console.log(products[product.length - 1]);
```

\*\*pop/push: used to change the original array by removing and adding new item. pop(remove last item), push(add new item at the end ).

\*\*slice: used to copy parts of an array without changing the original array. product.slice(1,4)=> copies element at the 1 index up to 3 element it doesn't include at the 4 element.

```js
products.push("phone"); // add phone at the end
products.pop(); // remove phone from the last
console.log(product.slice(1, 3)); // prints element at the 1 and 2
```

#### map

\*\*map takes an array , applies every transformation to every item, and gives a new array with the result.

```js
const numbers = [1, 2, 3];
const doubled = numbers.map((n) => n * 2);

console.log(doubled); // [2, 4, 6]
console.log(numbers); // [1, 2, 3]  (original untouched)
```

## filter

Returns a **new array** with only the items that pass a test. The original is not changed.

```js
const available = products.filter((p) => p.inStock);
const cheapAndAvailable = products.filter((p) => p.price < 100 && p.inStock);
```

- The callback returns `true` (keep) or `false` (drop).
- The result can be shorter or empty (`[]`), never longer.

## find

Returns the **first item** that passes a test, or `undefined` if nothing matches.

```js
const product = products.find((p) => p.id === 2);
if (!product) console.log("Product not found");
```

- `filter` returns an array of all matches. `find` returns one item.
- Always check for `undefined` before using the result.
- `findIndex` returns the position (or `-1`).

## some / every

Both return `true` or `false`.

```js
products.some((p) => !p.inStock); // is at least one out of stock?
products.every((p) => p.inStock); // are all in stock?
```

- `some` stops at the first `true`. `every` stops at the first `false`.
- `[].every(...)` is `true` and `[].some(...)` is `false`.

## reduce

Combines all items into **one value** (a total, a count, or an object).

```js
const total = products.reduce((sum, p) => sum + p.price, 0);
```

- `accumulator` is the running result. The callback must **return** it every round.
- Always give an initial value (the `0` at the end).
- Use it for totals, counts, and grouping. Use `map` or `filter` when they are enough.

## sort

Puts items in order. It **changes the original array**.

```js
const byPrice = [...products].sort((a, b) => a.price - b.price); // low to high
const byName = [...products].sort((a, b) => a.name.localeCompare(b.name));
```

- Default `sort()` sorts as text, so `[10, 9, 1]` becomes `[1, 10, 9]`.
- Numbers: `a - b` is ascending, `b - a` is descending.
- Strings: use `localeCompare`.
- Copy with `[...array]` first to keep the original order.

## Key Lessons

- `map`, `filter`, `find`, `some`, `every`, and `reduce` do not change the original array.
- `sort`, `push`, and `pop` do change it.
- Callbacks with `{}` need an explicit `return`.
