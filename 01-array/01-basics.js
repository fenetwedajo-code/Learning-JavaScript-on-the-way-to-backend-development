"use strict";
const products = ["Laptop", "Mouse", "Keyboard"]; 
// index:              0          1         2

console.log(products[0]);      // laptop
console.log(products[1]);     // mouse
console.log(products[2]);    // keyboard
console.log(products.length);  // 3 is number of items in the array

// adding and removing item to/from the last of the array

products.push("monitor"); // monitor is added to the end of array

const removed = products.pop(); // monitor is removed from the last of the array

console.log(removed); // monitor

// "includes" checks if a value exist and returns true or false

console.log(products.includes("keyboard")); // true
console.log(products.includes("monitor")); // false

// slice copies part of an array it does not change the original
const copiedProducts = products.slice(0, 2); // copies from index 0 to index 2 (not including 2)
console.log(copiedProducts); // ["Laptop", "Mouse"]