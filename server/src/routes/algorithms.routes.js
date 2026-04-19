import { Router } from "express";

const router = Router();

const algorithms = [
  {
    key: "bubble",
    label: "Bubble Sort",
    complexity: "O(n^2)",
    description: "Repeatedly swaps adjacent values until larger values drift to the end.",
  },
  {
    key: "selection",
    label: "Selection Sort",
    complexity: "O(n^2)",
    description: "Finds the smallest remaining value and places it into the next slot.",
  },
  {
    key: "insertion",
    label: "Insertion Sort",
    complexity: "O(n^2)",
    description: "Builds a sorted section by shifting larger items and inserting the current value.",
  },
  {
    key: "merge",
    label: "Merge Sort",
    complexity: "O(n log n)",
    description: "Splits the array recursively, then merges the halves back in sorted order.",
  },
  {
    key: "quick",
    label: "Quick Sort",
    complexity: "O(n log n) average",
    description: "Partitions around a pivot, then sorts both sides recursively.",
  },
];

router.get("/", (_req, res) => {
  res.json({ algorithms });
});

export default router;
