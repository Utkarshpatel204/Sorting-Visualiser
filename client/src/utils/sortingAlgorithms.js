export const algorithmCatalog = [
  {
    key: "bubble",
    label: "Bubble Sort",
    complexity: "O(n^2)",
    description: "Small adjacent swaps gradually move the largest values to the end.",
  },
  {
    key: "selection",
    label: "Selection Sort",
    complexity: "O(n^2)",
    description: "Each pass finds the smallest remaining value and locks it into place.",
  },
  {
    key: "insertion",
    label: "Insertion Sort",
    complexity: "O(n^2)",
    description: "Values slide left through the sorted region until they land in the right spot.",
  },
  {
    key: "merge",
    label: "Merge Sort",
    complexity: "O(n log n)",
    description: "The list is split, sorted in smaller chunks, and merged back together.",
  },
  {
    key: "quick",
    label: "Quick Sort",
    complexity: "O(n log n) average",
    description: "A pivot divides the array into lower and higher values, then both sides recurse.",
  },
];

const createContext = (input) => {
  const values = [...input];
  const steps = [];
  const metrics = {
    comparisons: 0,
    swaps: 0,
  };
  const sortedSet = new Set();

  const snapshot = (active = []) => {
    steps.push({
      array: [...values],
      active: [...active],
      sorted: [...sortedSet].sort((left, right) => left - right),
      comparisons: metrics.comparisons,
      swaps: metrics.swaps,
    });
  };

  const markSorted = (index, active = [index]) => {
    sortedSet.add(index);
    snapshot(active);
  };

  const markAllSorted = () => {
    values.forEach((_value, index) => sortedSet.add(index));
    snapshot();
  };

  return {
    values,
    steps,
    metrics,
    sortedSet,
    snapshot,
    markSorted,
    markAllSorted,
  };
};

const finalize = ({ values, steps, metrics, markAllSorted }) => {
  markAllSorted();

  return {
    steps,
    metrics: { ...metrics },
    sortedArray: [...values],
  };
};

const bubbleSort = (input) => {
  const context = createContext(input);
  const { values, metrics, snapshot, markSorted, sortedSet } = context;

  snapshot();

  for (let outer = 0; outer < values.length; outer += 1) {
    let swapped = false;

    for (let inner = 0; inner < values.length - outer - 1; inner += 1) {
      metrics.comparisons += 1;
      snapshot([inner, inner + 1]);

      if (values[inner] > values[inner + 1]) {
        metrics.swaps += 1;
        [values[inner], values[inner + 1]] = [values[inner + 1], values[inner]];
        swapped = true;
        snapshot([inner, inner + 1]);
      }
    }

    markSorted(values.length - outer - 1);

    if (!swapped) {
      for (let index = 0; index < values.length - outer - 1; index += 1) {
        sortedSet.add(index);
      }
      snapshot();
      break;
    }
  }

  return finalize(context);
};

const selectionSort = (input) => {
  const context = createContext(input);
  const { values, metrics, snapshot, markSorted } = context;

  snapshot();

  for (let start = 0; start < values.length; start += 1) {
    let minIndex = start;

    for (let current = start + 1; current < values.length; current += 1) {
      metrics.comparisons += 1;
      snapshot([minIndex, current]);

      if (values[current] < values[minIndex]) {
        minIndex = current;
        snapshot([start, minIndex]);
      }
    }

    if (minIndex !== start) {
      metrics.swaps += 1;
      [values[start], values[minIndex]] = [values[minIndex], values[start]];
      snapshot([start, minIndex]);
    }

    markSorted(start);
  }

  return finalize(context);
};

const insertionSort = (input) => {
  const context = createContext(input);
  const { values, metrics, snapshot, sortedSet } = context;

  snapshot();

  for (let index = 1; index < values.length; index += 1) {
    const currentValue = values[index];
    let position = index - 1;

    snapshot([index]);

    while (position >= 0) {
      metrics.comparisons += 1;
      snapshot([position, position + 1]);

      if (values[position] <= currentValue) {
        break;
      }

      values[position + 1] = values[position];
      metrics.swaps += 1;
      snapshot([position, position + 1]);
      position -= 1;
    }

    values[position + 1] = currentValue;
    snapshot([position + 1]);

    for (let sortedIndex = 0; sortedIndex <= index; sortedIndex += 1) {
      sortedSet.add(sortedIndex);
    }
    snapshot([position + 1]);
  }

  return finalize(context);
};

const mergeSort = (input) => {
  const context = createContext(input);
  const { values, metrics, snapshot } = context;

  const merge = (start, middle, end) => {
    const left = values.slice(start, middle + 1);
    const right = values.slice(middle + 1, end + 1);
    let leftIndex = 0;
    let rightIndex = 0;
    let writeIndex = start;

    while (leftIndex < left.length && rightIndex < right.length) {
      metrics.comparisons += 1;
      snapshot([start + leftIndex, middle + 1 + rightIndex, writeIndex]);

      if (left[leftIndex] <= right[rightIndex]) {
        values[writeIndex] = left[leftIndex];
        leftIndex += 1;
      } else {
        values[writeIndex] = right[rightIndex];
        rightIndex += 1;
      }

      metrics.swaps += 1;
      snapshot([writeIndex]);
      writeIndex += 1;
    }

    while (leftIndex < left.length) {
      values[writeIndex] = left[leftIndex];
      leftIndex += 1;
      metrics.swaps += 1;
      snapshot([writeIndex]);
      writeIndex += 1;
    }

    while (rightIndex < right.length) {
      values[writeIndex] = right[rightIndex];
      rightIndex += 1;
      metrics.swaps += 1;
      snapshot([writeIndex]);
      writeIndex += 1;
    }
  };

  const sort = (start, end) => {
    if (start >= end) {
      return;
    }

    const middle = Math.floor((start + end) / 2);
    sort(start, middle);
    sort(middle + 1, end);
    merge(start, middle, end);
  };

  snapshot();
  sort(0, values.length - 1);

  return finalize(context);
};

const quickSort = (input) => {
  const context = createContext(input);
  const { values, metrics, snapshot, sortedSet } = context;

  const partition = (low, high) => {
    const pivotValue = values[high];
    let boundary = low;

    for (let current = low; current < high; current += 1) {
      metrics.comparisons += 1;
      snapshot([current, boundary, high]);

      if (values[current] < pivotValue) {
        if (current !== boundary) {
          metrics.swaps += 1;
          [values[current], values[boundary]] = [values[boundary], values[current]];
          snapshot([current, boundary, high]);
        }
        boundary += 1;
      }
    }

    if (boundary !== high) {
      metrics.swaps += 1;
      [values[boundary], values[high]] = [values[high], values[boundary]];
      snapshot([boundary, high]);
    }

    sortedSet.add(boundary);
    snapshot([boundary]);

    return boundary;
  };

  const sort = (low, high) => {
    if (low > high) {
      return;
    }

    if (low === high) {
      sortedSet.add(low);
      snapshot([low]);
      return;
    }

    const pivotIndex = partition(low, high);
    sort(low, pivotIndex - 1);
    sort(pivotIndex + 1, high);
  };

  snapshot();
  sort(0, values.length - 1);

  return finalize(context);
};

export const sortingAlgorithms = {
  bubble: {
    ...algorithmCatalog[0],
    run: bubbleSort,
  },
  selection: {
    ...algorithmCatalog[1],
    run: selectionSort,
  },
  insertion: {
    ...algorithmCatalog[2],
    run: insertionSort,
  },
  merge: {
    ...algorithmCatalog[3],
    run: mergeSort,
  },
  quick: {
    ...algorithmCatalog[4],
    run: quickSort,
  },
};

export const getAlgorithm = (key) => sortingAlgorithms[key] ?? sortingAlgorithms.bubble;
