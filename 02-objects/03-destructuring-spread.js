"use strict";
// These three features use the same ... and { } / [ ] symbols, so the confusing part is knowing which is which. We'll take them one by one.

// 1. Destructuring: unpacking/pulling values from arrays or properties from objects into distinct variables

const user = { name: "Abel", age: 22, city: "Jimma" };

// Without destructuring
const name1 = user.name;
const age1 = user.age;

// With destructuring
const { name, age } = user;
console.log(name, age);   // "Abel" 22

// 2. Spread: copying all properties of an object or all items of an array into a new object or array

