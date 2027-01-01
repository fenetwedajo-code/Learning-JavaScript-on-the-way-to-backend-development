"use strict";

const mongoose = require("mongoose");

function validateId(req, res, next, id) {
  if (!mongoose.isValidObjectId(id)) {
    return res.status(400).json({ error: "Invalid id" });
  }
  next();
}

module.exports = validateId;