"use strict ";
// a promise is an object that represents a value you don't have yet , but will get later(or error if it fails)

 
  function getUser(id) {
  return new Promise(resolve => {
    setTimeout(() => resolve({ id, name: "Abel" }), 1000);
  });
}

function getOrders(userId) {
  return new Promise(resolve => {
    setTimeout(() => resolve(["Laptop", "Mouse"]), 1000);
  });
}

getUser(1)
  .then(user => getOrders(user.id).then(orders => console.log(user.name, orders)))
  .catch(error => console.log(error));

  async function five() {
  return 5;
}

//five().then(n => console.log(n));   // 5
console.log(five());                // Promise { 5 }