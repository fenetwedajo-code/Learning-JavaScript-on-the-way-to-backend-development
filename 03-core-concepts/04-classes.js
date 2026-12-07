"use strict";
 
//class is a blueprint for creating objects with shared properties and methods.

class Person {
  constructor(name, age) {
    this.name = name;
    this.age = age;
  }

  greet() {
    console.log(`Hi, I am ${this.name}`);
  }
}

const abel = new Person("Abel", 22);
const sara = new Person("Sara", 25);

abel.greet();   // Hi, I am Abel
sara.greet();// Hi, I am Sara

console.log(abel instanceof Person); // true

class Account {
  #balance = 0;              // private: only usable inside the class

  constructor(owner) {
    this.owner = owner;
  }

  deposit(amount) {
    if (amount <= 0) throw new Error("Amount must be positive");
    this.#balance += amount;
  }

  getBalance() {
    return this.#balance;
  }
}

const acc = new Account("Abel");
acc.deposit(100);
console.log(acc.getBalance());   // 100
//console.log(acc.#balance);       // SyntaxError: can't access from outside