"use strict";

require("dotenv").config();               // must be first
const express = require("express");
const connectDB = require("./db");
const logger = require("./middleware/logger");
const errorHandler = require("./middleware/errorHandler");
const todoRoutes = require("./routes/todos");

const app = express();
const PORT = process.env.PORT || 3000;

app.use(express.json());
app.use(logger);

app.use("/todos", todoRoutes);

app.use((req, res) => {
  res.status(404).json({ error: "Route not found" });
});

app.use(errorHandler);

async function start() {
  await connectDB();                      // connect first
  app.listen(PORT, () => {
    console.log(`Todo API running on http://localhost:${PORT}`);
  });
}

start().catch(error => {
  console.error("Failed to start:", error.message);
  process.exit(1);
});