"use strict";

const electronics = [
  { name: "laptop", price: 60000 , inStock: true},
  { name: "mouse", price: 4000 ,inStock: true},
  { name: "phone", price: 60000 ,inStock: true},
  { name: "television", price: 60000 , inStock: true},
  { name: "tablet", price: 3000 , inStock: false }
];


const filteredElectronics = electronics
  .filter(e => e.price < 5000 && e.inStock)
  .map(e => e.name.toUpperCase());

console.log("filtered electronics:", filteredElectronics); 

console.log("original electronics:", electronics);

const num1 = [1, 2, 3, 4, 6,];
const num2 = [5, 7];

const combined = [...num1, ...num2];
console.log("combined array:", combined);

combined.sort((a, b) => (a - b));

console.log("sorted:", combined);

const filteredAndMapped = combined
  .filter(num => num % 2 === 0)
  .map(num => num * 2);
console.log("filtered and mapped:", filteredAndMapped);
