"use strict";
//sort puts the items of an array in order. Unlike map, filter, and reduce, it changes the original array (it sorts in place) and also returns that same array.

const fruits = ["banana", "apple", "cherry"];
fruits.sort();

console.log(fruits);   // ["apple", "banana", "cherry"]  (the original changed)

// for numbers

const numbers = [10, 9, 1, 100];

numbers.sort((a, b) => a - b);   // ascending (small to big)
console.log(numbers);            // [1, 9, 10, 100]

numbers.sort((a, b) => b - a);   // descending (big to small)
console.log(numbers);            // [100, 10, 9, 1]

