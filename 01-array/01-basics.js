"use strict";

// Arrays basics: index starts at 0, push/pop change the original,
// slice does not, includes returns true/false.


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

// for of loop through every item 
for (const item of products) {
  console.log(item);
}

// tasks: 1.create an array of 5 numbers and print the first and last item and the length 
const numbers = [10, 20, 30, 40, 50];
console.log(numbers[0]); // 10
console.log(numbers[numbers.length - 1]);// 50

numbers.push(60);
numbers.pop();
console.log(numbers);// [10, 20, 30, 40, 50]
const checkExistance = numbers.includes(70);
console.log(checkExistance); // false

const copiedNumbers = numbers.slice(1, 4);
console.log("Copied numbers: ", copiedNumbers); // [20, 30, 40]
console.log("Original numbers: ", numbers); // [10, 20, 30, 40, 50]

numbers.push(73, 77);

console.log("even numbers:");

for (const num of numbers) {
  if (num % 2 === 0) {
    console.log(num); // prints even numbers
  }
}