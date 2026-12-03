"use strict";
// Some and every
// both methods asks a yes/no question about the whole array and return true or false

//some: Does at least one item pass the test?
// every: Do all items pass the test ?

const scores = [45, 67, 89,];
console.log(scores.some(s => s > 50)); //true
console.log(scores.every(s => s > 50));// false