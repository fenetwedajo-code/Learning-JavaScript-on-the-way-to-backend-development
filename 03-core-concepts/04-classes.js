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