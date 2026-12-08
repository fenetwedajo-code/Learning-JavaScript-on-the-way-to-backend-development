"use strict";
//first synchronous code

console.log("1. Start");
console.log("2. Middle");
console.log("3. End");
// 1. Start
// 2. Middle
// 3. End

//first async code
function getUser(id, callback) {
  console.log("Looking up user...");
  setTimeout(() => {
    callback({ id, name: "Abel" });
  }, 1000);
}

getUser(1, teacher => {
  console.log("Got user:", teacher);
});

console.log("This prints first");

//error handling with callbacks ( the node convention)
function divide(a, b, callback) {
  setTimeout(() => {
    if (b === 0) {
      callback(new Error("cannot divide by zero"), null);
    } else {
      callback(null, a / b);
    }
  }, 500);
}

divide(10, 2, (error, result) => {
  if(error) {
    console.log("Error:", error.message);
    return;
  }

  console.log("Result:", result);
})