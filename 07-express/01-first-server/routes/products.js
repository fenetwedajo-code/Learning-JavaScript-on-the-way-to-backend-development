"use strict";

const express = require("express");
const controller = require("../controller/productController");

const router = express.Router();

router.get("/", controller.getProducts);
router.get("/search", controller.searchProducts);   // must come BEFORE "/:id"
router.get("/:id", controller.getProduct);
router.post("/", controller.createProduct);

module.exports = router;