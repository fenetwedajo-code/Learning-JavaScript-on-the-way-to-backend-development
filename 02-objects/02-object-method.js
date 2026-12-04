" use strict";
// An object can also have methods, which are functions that belong to the object.

// 1. Object.keys() returns an array of the object's keys

const user = { name: "Abel", age: 22, city: "Jimma" };

console.log("keys:", Object.keys(user)); // ["name", "age", "city"]

// 2. Object.values() returns an array of the object's values

console.log("values:", Object.values(user)); // ["Abel", 22, "Jimma"]

// 3. Object.entries() returns an array of the object's key-value pairs

console.log("entries:", Object.entries(user)); // [["name", "Abel"], ["age", 22], ["city", "Jimma"]]

// 4. Object.assign() copies the values of all enumerable own properties from one or more source objects to a target object

const defaults = { theme:"light", lang:"en" };
const settings = { lang: "am" };

const merged = Object.assign({}, defaults, settings);
console.log("merged:", merged); // { theme: "dark", lang: "en" }
console.log("default:", defaults); // { theme: "light", lang: "en" }
console.log("settings:", settings); // { theme: "dark" }