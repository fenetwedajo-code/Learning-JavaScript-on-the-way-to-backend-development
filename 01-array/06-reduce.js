"use strict";
//reduce goes through an array and combines all items into one single value. That value can be a number (a total), an object (grouped data), a string, or even another array.

const products = [
  { id: 1, name: "Laptop", price: 1200, inStock: true },
  { id: 2, name: "Mouse", price: 25, inStock: true },
  { id: 3, name: "Keyboard", price: 80, inStock: false },
];

const totalPrice = products.reduce((total, p) => total + p.price, 0);
console.log(totalPrice);   // 1305