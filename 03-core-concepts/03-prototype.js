"use strict";

//
const animal = {
  eat() {
    console.log(`${this.name} is eating`);
  },
  sound() {
    console.log(`${this.name} is making a sound`);
  }
};

// dog's prototype is animal

const dog = Object.create(animal);
dog.name = "Rex";
const aboutDog = dog.eat(); // Rex is eating
const aboutDogSound = dog.sound(); // Rex is making a sound

console.log(aboutDog); // true
console.log(aboutDogSound); // true