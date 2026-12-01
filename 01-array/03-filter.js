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