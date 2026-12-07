"use strict";
const teacher = {
  name: "Abel",
  greet() {
    console.log(`Hi, I am ${this.name}`);
    //console.log(`Hi, I am ${this.name}`); same with the above
  },
};

teacher.greet();

const employee = {
  name: "bontu",
  greet() {
    console.log(`Hi, I am ${this.name}`);
    //console.log(`Hi, I am ${this.name}`); same with the above
  },
};

employee.greet();  // Hi, I am bontu

const user = {
  name: "Abel",
  hobbies: ["reading", "coding"],
  showHobbies() {
    this.hobbies.forEach(hobby => {
      console.log(`${this.name} likes ${hobby}`);   // this = user
    });
  },
};

user.showHobbies();
// Abel likes reading
// Abel likes coding