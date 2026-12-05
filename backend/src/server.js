
import express from "express";
import cors from "cors";
import dotenv from "dotenv";
import helmet from "helmet";

import analysisRoutes from "./routes/analysisRoutes.js";

dotenv.config();

const app = express();
app.set("trust proxy", 1);

const PORT = process.env.PORT || 5000;

app.use(helmet());

app.use(
  cors({
    origin:
      process.env.CLIENT_URL ||
      "http://localhost:5173",
  })
);

app.use(express.json({ limit: "1mb" }));

app.get("/", (req, res) => {
  res.json({
    message: "CodeLens AI Backend is running",
    status: "success",
  });
});

app.get("/api/health", (req, res) => {
  res.json({
    status: "healthy",
    service: "CodeLens AI API",
  });
});

// Code Analysis API
app.use("/api/analyze", analysisRoutes);

// Unknown routes
app.use((req, res) => {
  res.status(404).json({
    success: false,
    message: "API route not found",
  });
});

// Error handling
app.use((error, req, res, next) => {
  const status =
    error.status === 413 ? 413 :
    error.status === 400 ? 400 : 500;

  res.status(status).json({
    success: false,
    message:
      status === 413 ? "Request too large" :
      status === 400 ? "Invalid request body" :
      "Internal server error",
  });
});

app.listen(PORT, () => {
  console.log(
    `CodeLens AI server running on port ${PORT}`
  );
});
