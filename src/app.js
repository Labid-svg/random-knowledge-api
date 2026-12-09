const path = require("path");
const express = require("express");
const cors = require("cors");
const knowledgeRoutes = require("./routes/knowledgeRoutes");

const app = express();

app.use(cors());
app.use(express.json());

// Serve the frontend website from /public when visiting /
app.use(express.static(path.join(__dirname, "..", "public")));

app.use((err, req, res, next) => {
  if (err instanceof SyntaxError && err.status === 400 && "body" in err) {
    return res.status(400).json({
      error: "Invalid JSON",
      message: "Request body contains malformed JSON."
    });
  }
  return next(err);
});

app.use("/", knowledgeRoutes);

app.use((req, res) => {
  res.status(404).json({
    error: "Route not found",
    message: `Cannot ${req.method} ${req.originalUrl}`
  });
});

app.use((err, req, res, next) => {
  console.error("Unhandled server error:", err);
  res.status(500).json({
    error: "Internal server error",
    message: "Something went wrong while processing your request."
  });
});

module.exports = app;
