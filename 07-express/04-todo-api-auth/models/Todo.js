"use strict";

const mongoose = require("mongoose");

const todoSchema = new mongoose.Schema(
  {
    text: { type: String, required: true, trim: true, minlength: 1 },
    done: { type: Boolean, default: false },
  },
  { timestamps: true }
);

todoSchema.set("toJSON", {
  virtuals: true,
  versionKey: false,
  transform: (_doc, ret) => {
    delete ret._id;
  },
});

module.exports = mongoose.model("Todo", todoSchema);