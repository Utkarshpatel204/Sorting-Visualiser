import { Router } from "express";

import { createRun, listRuns } from "../services/runStore.js";

const router = Router();

router.get("/", async (req, res) => {
  try {
    const limit = Number.parseInt(req.query.limit ?? "8", 10);
    const runs = await listRuns(Number.isNaN(limit) ? 8 : limit);
    res.json({ runs });
  } catch (error) {
    res.status(500).json({
      message: "Unable to fetch runs.",
      error: error.message,
    });
  }
});

router.post("/", async (req, res) => {
  try {
    const { algorithm, arraySize, durationMs, comparisons, swaps } = req.body;

    if (
      typeof algorithm !== "string" ||
      typeof arraySize !== "number" ||
      typeof durationMs !== "number" ||
      typeof comparisons !== "number" ||
      typeof swaps !== "number"
    ) {
      return res.status(400).json({
        message: "algorithm, arraySize, durationMs, comparisons, and swaps are required.",
      });
    }

    const run = await createRun({
      algorithm,
      arraySize,
      durationMs,
      comparisons,
      swaps,
    });

    return res.status(201).json({ run });
  } catch (error) {
    return res.status(500).json({
      message: "Unable to save run.",
      error: error.message,
    });
  }
});

export default router;
