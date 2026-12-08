"use strict";

// Normal function that returns a promise 
function getUser(id) {
  return new Promise((resolve, reject) => {
    setTimeout(() => {
      if (id <= 0) reject(new Error("invalid id"));
      else resolve({ id, name: "abel" });
    }, 1000);
  })
}

function getOrders(userId) {
  return new Promise(resolve => {
    setTimeout(() => resolve(["laptop"], ["mouse"]), 1000);
  })
}

// async function and await

async function step1() {
  console.log("asking for user...");
  const user = await getUser(1);
  const order = await getOrders(user.id);
  console.log("got:", user);
  console.log(order);
}

step1();
console.log("this prints right away");