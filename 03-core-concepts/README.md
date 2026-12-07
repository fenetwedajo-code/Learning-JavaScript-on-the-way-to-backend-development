# 03 - Core Concepts

Notes and practice on closures, `this`, prototypes, and classes: the ideas that explain how JavaScript really works.

## Files

| File                                   | Topic                                       | Status |
| -------------------------------------- | ------------------------------------------- | ------ |
| [01-closures.js](./01-closures.js)     | Scope, closures, private data               | 🔄     |
| [02-this.js](./02-this.js)             | The `this` keyword, `bind`, `call`, `apply` | ⏳     |
| [03-prototypes.js](./03-prototypes.js) | Prototype chain, `Object.create`, `new`     | ⏳     |
| [04-classes.js](./04-classes.js)       | Classes, `extends`, `super`, private fields | ⏳     |

(✅ Done, 🔄 In progress, ⏳ Not started)

## Closures

Scope means where a variable can be seen. Inner code can see outer variables, but outer code can't see inner ones.

A **closure** is a function that remembers the variables from where it was created, even after the outer function has finished.

```js
function makeCounter() {
  let count = 0;
  return function () {
    count++;
    return count;
  };
}

const counter = makeCounter();
counter(); // 1
counter(); // 2
```

- Each call to the outer function creates a separate set of remembered variables.
- Closures give **private data**: nothing outside can touch `count` directly.
- A callback that uses an outside variable is a closure.
- `var` in a loop shares one variable, while `let` gives each round its own.

## this

`this` refers to the object that is calling the function. Its value is decided **when the function is called**, not when it is written.

```js
user.greet(); // this = user (left of the dot)
greet(); // this = undefined (strict mode)
```

| How it's called             | What `this` is                   |
| --------------------------- | -------------------------------- |
| `obj.method()`              | `obj`                            |
| `fn()` plain call           | `undefined` in strict mode       |
| Arrow function              | `this` from where it was written |
| `fn.call(x)` / `fn.bind(x)` | `x`                              |
| `new Person()`              | the new object                   |

- Pulling a method out of its object loses `this`.
- Fix it with `bind` or an arrow wrapper.
- Use arrow functions **inside** methods, not as methods.

## Prototypes

Every object has a hidden link to another object, its **prototype**. If a property isn't found on the object, JavaScript looks up the chain until it finds it or reaches `null`.

```js
const dog = Object.create(animal); // dog's prototype is animal
dog.name = "Rex";
dog.eat(); // found on animal
```

- Methods like `map` and `toString` live on prototypes and are shared.
- `dog` is **not a copy** of `animal`. It only links to it.
- `hasOwnProperty` checks own properties. `in` checks own and inherited.
- `new` creates an object, links it to the constructor's `.prototype`, runs the constructor, and returns the object.

## Classes

A class is a blueprint for creating similar objects. It is cleaner syntax over prototypes, not a new system.

```js
class Person {
  constructor(name) {
    this.name = name;
  }

  greet() {
    console.log(`Hi, I am ${this.name}`);
  }
}

const abel = new Person("Abel");
```

- `constructor` runs when you use `new` and sets up the instance's data.
- Methods go on the prototype and are shared by all instances.
- `extends` gives inheritance. Call `super(...)` first in a child constructor.
- `#name` makes a field private.
- `static` methods belong to the class, not to instances.
- Class methods can lose `this` just like object methods.

## Key Lessons

- A closure is a function plus the variables it remembers.
- `this` depends on **how** a function is called, so look left of the dot.
- Objects look up missing properties through the prototype chain.
- Classes are syntax over prototypes.
