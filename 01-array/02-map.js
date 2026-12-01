"use strict";

// Map: takes an array , applies  the same transformation to every item , and gives a new array with the result.

const number = [1, 2, 3];

const doubled = number.map(f => f /2);
console.log("maped numbers:", doubled);

const electronics = [
  { name: "laptop", price: 60000 },
  { name: "mouse", price: 60000 },
  { name: "phone", price: 60000 },
  { name: "television", price: 60000 },
  { name: "tablet", price: 60000 }
];

const names = electronics.map(e => e.name);
console.log("electronics names:", names); // ["laptop", "mouse", "phone", "television", "tablet"]
const withTax = electronics.map(e => (
  {
    name: e.name,
    price: e.price * 1.18
  }
));
console.log("electronics with tax:", withTax);