import mongoose from "mongoose";

const sortRunSchema = new mongoose.Schema(
  {
    algorithm: {
      type: String,
      required: true,
      trim: true,
    },
    arraySize: {
      type: Number,
      required: true,
      min: 5,
    },
    durationMs: {
      type: Number,
      required: true,
      min: 0,
    },
    comparisons: {
      type: Number,
      required: true,
      min: 0,
    },
    swaps: {
      type: Number,
      required: true,
      min: 0,
    },
  },
  {
    timestamps: true,
  }
);

const SortRun = mongoose.models.SortRun ?? mongoose.model("SortRun", sortRunSchema);

export default SortRun;
