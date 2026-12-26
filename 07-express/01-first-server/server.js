"use strict";

const express = require("express");
const productRoutes = require("./routes/products");

const app = express();
const PORT = 3000;

app.use(express.json());                 // reads JSON bodies, must be before routes

app.get("/", (req, res) => {
  res.send("Hello from my first server");
});

app.use("/products", productRoutes);     // everything under /products

app.listen(PORT, () => {
  console.log(`Server running on http://localhost:${PORT}`);
});