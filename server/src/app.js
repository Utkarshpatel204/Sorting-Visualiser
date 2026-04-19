import cors from "cors";
import express from "express";

import algorithmsRoutes from "./routes/algorithms.routes.js";
import runsRoutes from "./routes/runs.routes.js";

const app = express();

app.use(cors());
app.use(express.json());

app.get("/health", (_req, res) => {
  res.json({
    status: "ok",
    mode: process.env.MONGO_URI ? "mongo-ready" : "memory-fallback",
  });
});

app.use("/api/algorithms", algorithmsRoutes);
app.use("/api/runs", runsRoutes);

app.use((_req, res) => {
  res.status(404).json({
    message: "Route not found",
  });
});

export default app;
