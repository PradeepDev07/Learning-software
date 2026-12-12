const express = require("express");
const helmet = require("helmet");
const cors = require("cors");
const morgan = require("morgan");

const env = require("./config/env");
const studentRoutes = require("./routes/student.routes");
const notFound = require("./middleware/not-found");
const errorHandler = require("./middleware/error-handler");

const app = express();

// Adds defensive HTTP headers (e.g. content-type protections) before routes run.
app.use(helmet());

const allowedOrigins =
  env.corsOrigin === "*"
    ? "*"
    : env.corsOrigin.split(",").map((origin) => origin.trim());

// CORS controls which browser origins may read responses; it is not authentication.
app.use(cors({ origin: allowedOrigins }));
// Parse JSON bodies before controllers read req.body. The 100kb cap limits memory use
// and reduces oversized-body abuse; choose a limit that matches the API payload contract.
app.use(express.json({ limit: "100kb" }));
// Request logging helps during development; use a privacy-aware production format in real systems.
app.use(morgan("dev"));

app.get("/api/health", (req, res) => {
  res.status(200).json({
    status: "ok",
    service: "student-api"
  });
});

app.use("/api/students", studentRoutes);

app.use(notFound);
app.use(errorHandler);

module.exports = app;
