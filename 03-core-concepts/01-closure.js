// scope:Scope means "where a variable can be seen."

"use strict";

const appName = "Shop";        // global: visible everywhere

function show() {
  const message = "Hello";     // function scope: only visible inside show()
  console.log(appName);        // works: inner code can see outer variables
  console.log(message);        // works
}

show();
//console.log(message);          // ReferenceError: not visible out here

// closure: A closure is a function that remembers the variables from where it was created, even after the outer function has finished.

function createAccount(startBalance) {
  let balance = startBalance;

  return {
    deposit(amount) {
      balance += amount;
      return balance;
    },
    getBalance() {
      return balance;
    },
  };
}

const account = createAccount(700);
account.deposit(800);
console.log(account.getBalance());

function multiplyBy(factor) {
  return n => n * factor;    // remembers factor
}

const double = multiplyBy(2);
const triple = multiplyBy(3);

console.log(double(5));   // 10
console.log(triple(5));   // 15
