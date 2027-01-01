"use strict";

const express = require("express");
const controller = require("../controllers/todoController");
const validateId = require("../middleware/validateId");


const router = express.Router();

router.param("id", validateId);

router.get("/", controller.getTodos);
router.get("/:id", controller.getTodo);
router.post("/", controller.createTodo);
router.patch("/:id", controller.updateTodo);
router.delete("/:id", controller.deleteTodo);

module.exports = router;