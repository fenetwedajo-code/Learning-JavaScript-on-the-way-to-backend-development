# 02 - Objects

Notes and practice on objects: how to create them, read them, loop over them, and take them apart.

## Files

| File                                                       | Topic                                                                 | Status |
| ---------------------------------------------------------- | --------------------------------------------------------------------- | ------ |
| [01-basics.js](./01-basics.js)                             | Keys, values, dot vs bracket, nested objects, `?.`, copy by reference | ✅     |
| [02-object-methods.js](./02-object-methods.js)             | `Object.keys`, `Object.values`, `Object.entries`, `Object.assign`     | ✅     |
| [03-destructuring-spread.js](./03-destructuring-spread.js) | Destructuring, spread, rest                                           | ✅     |

(✅ Done, 🔄 In progress, ⏳ Not started)

## Object basics

An object stores related information about **one thing** as key-value pairs. I read each value by its key name.

```js
const book = { title: "Atomic Habits", author: "James Clear", pages: 320 };
console.log(book.title); // dot notation
console.log(book["author"]); // bracket notation
```

- Missing keys give `undefined`, not an error.
- Add or change with `book.year = 2018`. Remove with `delete book.pages`.
- Use brackets when the key is stored in a variable: `book[key]`.
- Use `?.` to read safely when something might not exist: `student.contact?.phone`.
- `const` protects the variable, not the contents.

## Copy by reference

`const b = a` does **not** copy an object. Both names point to the same object.

```js
const copy = { ...book }; // a real (shallow) copy
```

## Object.keys / values / entries

These turn an object into an array, so I can use `for...of`, `map`, `filter`, and `reduce`.

```js
Object.keys(user); // ["name", "age"]
Object.values(user); // ["Abel", 22]
Object.entries(user); // [["name", "Abel"], ["age", 22]]

for (const [key, value] of Object.entries(user)) {
  console.log(`${key}: ${value}`);
}
```

- Count properties with `Object.keys(obj).length`.

## Destructuring

Takes values out of an object (by **name**) or an array (by **position**) into separate variables.

```js
const { name, age } = user;
const [first, second] = colors;
const { country = "Ethiopia" } = user; // default value
```

## Spread

Pours the contents of an array or object into a new one. Used to copy and update without changing the original.

```js
const updated = { ...user, age: 23 };
const more = [...colors, "yellow"];
```

- Later keys overwrite earlier ones.
- The copy is **shallow**: nested objects are still shared.

## Rest

Collects the leftovers into one variable. Same `...` as spread, but on the left side or in function parameters.

```js
const [head, ...tail] = [1, 2, 3, 4];
const { password, ...safeUser } = user; // remove a field
function sum(...numbers) {}
```

- Rest must always be last.

## Spread vs Rest

- **Spread** pours out (building something new, right side).
- **Rest** scoops up (taking apart, left side or parameters).

## Key Lessons

- Objects are found by **name**, arrays by **position**.
- `b = a` shares the object. Use `{ ...a }` to copy.
- `Object.entries` plus `for...of` is the way to loop over an object.
- Spread copies are shallow.
