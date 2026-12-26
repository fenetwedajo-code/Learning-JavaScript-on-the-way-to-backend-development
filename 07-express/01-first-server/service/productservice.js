"use strict";

const products = [
  { id: 1, name: "Laptop", price: 1200 },
  { id: 2, name: "Mouse", price: 25 },
  { id: 3, name: "Keyboard", price: 80 },
];

function getAll() {
  return products;
}

function getById(id) {
  return products.find(p => p.id === id);
}

function searchByMaxPrice(maxPrice) {
  return products.filter(p => p.price <= maxPrice);
}

function create({ name, price }) {
  const product = { id: Date.now(), name, price };
  products.push(product);
  return product;
}

module.exports = { getAll, getById, searchByMaxPrice, create };