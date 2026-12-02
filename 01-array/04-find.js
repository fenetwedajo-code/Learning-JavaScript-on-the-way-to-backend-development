"use strict";
//The idea: find goes through an array and returns the first item that passes your test

const electronics = [
  {id: 1, name: "laptop", price: 60000 },
  {id: 2, name: "mouse", price: 60000 },
  {id: 3, name: "phone", price: 60000 },
  {id: 4, name: "television", price: 60000 },
  {id: 5, name: "tablet", price: 60000 }
];

const found = electronics.find(e => e.id === 3);

const found2 = electronics.find(e => e.id === 2)
//found2.map(e => e.name);
  
console.log("found:", found2);