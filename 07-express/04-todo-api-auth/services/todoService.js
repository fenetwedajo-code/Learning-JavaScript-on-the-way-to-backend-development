"use strict";

const Todo = require("../models/Todo");

async function getAll(done) {
  const filter = done === undefined ? {} : { done };
  return Todo.find(filter).sort({ createdAt: -1 });
}

async function getById(id) {
  return Todo.findById(id);
}

async function create(text) {
  return Todo.create({ text });
}

async function update(id, changes) {
  return Todo.findByIdAndUpdate(id, changes, {
    new: true,
    runValidators: true,
  });
}

async function remove(id) {
  const deleted = await Todo.findByIdAndDelete(id);
  return deleted !== null;
}

module.exports = { getAll, getById, create, update, remove };