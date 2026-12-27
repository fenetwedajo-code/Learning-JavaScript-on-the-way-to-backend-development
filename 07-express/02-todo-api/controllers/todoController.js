"use strict";

const todoService = require("../services/todoService");

async function getTodos(req, res) {
  let done;
  if (req.query.done === "true") done = true;
  if (req.query.done === "false") done = false;

  res.json(await todoService.getAll(done));
}

async function getTodo(req, res) {
  const todo = await todoService.getById(Number(req.params.id));
  if (!todo) return res.status(404).json({ error: "Todo not found" });
  res.json(todo);
}

async function createTodo(req, res) {
  const { text } = req.body;

  if (typeof text !== "string" || text.trim() === "") {
    return res.status(400).json({ error: "text is required" });
  }

  const todo = await todoService.create(text.trim());
  res.status(201).json(todo);
}

async function updateTodo(req, res) {
  const { text, done } = req.body;
  const changes = {};

  if (text !== undefined) {
    if (typeof text !== "string" || text.trim() === "") {
      return res.status(400).json({ error: "text must be a non-empty string" });
    }
    changes.text = text.trim();
  }

  if (done !== undefined) {
    if (typeof done !== "boolean") {
      return res.status(400).json({ error: "done must be true or false" });
    }
    changes.done = done;
  }

  const todo = await todoService.update(Number(req.params.id), changes);
  if (!todo) return res.status(404).json({ error: "Todo not found" });
  res.json(todo);
}

async function deleteTodo(req, res) {
  const deleted = await todoService.remove(Number(req.params.id));
  if (!deleted) return res.status(404).json({ error: "Todo not found" });
  res.status(204).send();   // 204 = success, no content
}

module.exports = { getTodos, getTodo, createTodo, updateTodo, deleteTodo };