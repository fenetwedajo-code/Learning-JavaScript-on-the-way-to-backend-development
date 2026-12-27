"use strict";

const fs = require("fs/promises");
const path = require("path");

const FILE = path.join(__dirname, "..", "data", "todos.json");

async function readAll() {
  try {
    return JSON.parse(await fs.readFile(FILE, "utf8"));
  } catch (error) {
    if (error.code === "ENOENT") return [];   // first run: no file yet
    throw error;
  }
}

async function writeAll(todos) {
  await fs.mkdir(path.dirname(FILE), { recursive: true });
  await fs.writeFile(FILE, JSON.stringify(todos, null, 2));
}

async function getAll(done) {
  const todos = await readAll();
  if (done === undefined) return todos;
  return todos.filter(t => t.done === done);
}

async function getById(id) {
  const todos = await readAll();
  return todos.find(t => t.id === id);
}

async function create(text) {
  const todos = await readAll();
  const todo = { id: Date.now(), text, done: false };
  await writeAll([...todos, todo]);
  return todo;
}

async function update(id, changes) {
  const todos = await readAll();
  const index = todos.findIndex(t => t.id === id);
  if (index === -1) return null;

  const updated = { ...todos[index], ...changes };
  todos[index] = updated;
  await writeAll(todos);
  return updated;
}

async function remove(id) {
  const todos = await readAll();
  const remaining = todos.filter(t => t.id !== id);
  if (remaining.length === todos.length) return false;   // nothing was deleted
  await writeAll(remaining);
  return true;
}

module.exports = { getAll, getById, create, update, remove };