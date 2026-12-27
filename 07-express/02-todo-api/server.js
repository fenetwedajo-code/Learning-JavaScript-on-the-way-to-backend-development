"use strict";

const express = require("express");
const logger = require("./middleware/logger");
const errorHandler = require("./middleware/errorHandler");
const todoRoutes = require("./routes/todos");

const app = express();
const PORT = 3000;

app.use(express.json());
app.use(logger);

app.use("/todos", todoRoutes);

// Unknown URL
app.use((req, res) => {
  res.status(404).json({ error: "Route not found" });
});

// Must be last
app.use(errorHandler);

app.listen(PORT, () => {
  console.log(`Todo API running on http://localhost:${PORT}`);
});