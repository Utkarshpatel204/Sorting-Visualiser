import mongoose from "mongoose";

import SortRun from "../models/SortRun.js";

const inMemoryRuns = [];

export const listRuns = async (limit = 8) => {
  if (mongoose.connection.readyState === 1) {
    return SortRun.find()
      .sort({ createdAt: -1 })
      .limit(limit)
      .lean();
  }

  return inMemoryRuns.slice(0, limit);
};

export const createRun = async (payload) => {
  if (mongoose.connection.readyState === 1) {
    return SortRun.create(payload);
  }

  const run = {
    id: `memory-${Date.now()}-${Math.random().toString(36).slice(2, 8)}`,
    ...payload,
    createdAt: new Date(),
    updatedAt: new Date(),
  };

  inMemoryRuns.unshift(run);

  if (inMemoryRuns.length > 20) {
    inMemoryRuns.length = 20;
  }

  return run;
};
