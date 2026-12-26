"use strict";

const productService = require("../services/productService");

function getProducts(req, res) {
  res.json(productService.getAll());
}

function getProduct(req, res) {
  const id = Number(req.params.id);
  const product = productService.getById(id);

  if (!product) {
    return res.status(404).json({ error: "Product not found" });
  }

  res.json(product);
}

function searchProducts(req, res) {
  const maxPrice = Number(req.query.maxPrice);

  if (Number.isNaN(maxPrice)) {
    return res.status(400).json({ error: "maxPrice must be a number" });
  }

  res.json(productService.searchByMaxPrice(maxPrice));
}

function createProduct(req, res) {
  const { name, price } = req.body;

  if (!name || typeof price !== "number") {
    return res.status(400).json({ error: "name and price are required" });
  }

  const product = productService.create({ name, price });
  res.status(201).json(product);
}

module.exports = { getProducts, getProduct, searchProducts, createProduct };