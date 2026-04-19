import { useEffect, useRef, useState } from "react";

import ControlPanel from "./components/ControlPanel.jsx";
import StatCard from "./components/StatCard.jsx";
import VisualizerBars from "./components/VisualizerBars.jsx";
import { getAlgorithms, getRuns, saveRun } from "./utils/api.js";
import {
  algorithmCatalog,
  getAlgorithm,
  sortingAlgorithms,
} from "./utils/sortingAlgorithms.js";

const DEFAULT_ARRAY_SIZE = 42;
const DEFAULT_SPEED = 68;

const createRandomArray = (size) =>
  Array.from({ length: size }, () => Math.floor(Math.random() * 84) + 12);

const initialMetrics = {
  comparisons: 0,
  swaps: 0,
};

const sleep = (duration) =>
  new Promise((resolve) => {
    window.setTimeout(resolve, duration);
  });

const speedToDelay = (speed) => Math.max(14, 220 - speed * 2);

const formatTimestamp = (timestamp) =>
  new Date(timestamp).toLocaleString([], {
    month: "short",
    day: "numeric",
    hour: "numeric",
    minute: "2-digit",
  });

function App() {
  const [algorithms, setAlgorithms] = useState(algorithmCatalog);
  const [selectedAlgorithm, setSelectedAlgorithm] = useState("bubble");
  const [arraySize, setArraySize] = useState(DEFAULT_ARRAY_SIZE);
  const [speed, setSpeed] = useState(DEFAULT_SPEED);
  const [values, setValues] = useState(() => createRandomArray(DEFAULT_ARRAY_SIZE));
  const [activeIndices, setActiveIndices] = useState([]);
  const [sortedIndices, setSortedIndices] = useState([]);
  const [metrics, setMetrics] = useState(initialMetrics);
  const [history, setHistory] = useState([]);
  const [isSorting, setIsSorting] = useState(false);
  const [statusMessage, setStatusMessage] = useState(
    "Fresh array ready. Choose an algorithm and press start."
  );

  const runTokenRef = useRef(0);

  const selectedDetails =
    algorithms.find((algorithm) => algorithm.key === selectedAlgorithm) ??
    sortingAlgorithms[selectedAlgorithm];

  const resetViewState = (nextValues, message) => {
    setValues(nextValues);
    setActiveIndices([]);
    setSortedIndices([]);
    setMetrics(initialMetrics);
    setStatusMessage(message);
  };

  const generateNewArray = (size = arraySize) => {
    const nextValues = createRandomArray(size);
    resetViewState(nextValues, "Fresh array ready. Choose an algorithm and press start.");
  };

  const loadHistory = async () => {
    try {
      const payload = await getRuns();
      setHistory(payload.runs ?? []);
    } catch (_error) {
      setHistory([]);
    }
  };

  useEffect(() => {
    if (!isSorting) {
      generateNewArray(arraySize);
    }
  }, [arraySize]);

  useEffect(() => {
    const syncApiData = async () => {
      try {
        const payload = await getAlgorithms();
        if (payload.algorithms?.length) {
          setAlgorithms(payload.algorithms);
        }
      } catch (_error) {
        setStatusMessage(
          "Local algorithm catalog loaded. Start the server to fetch live metadata and history."
        );
      }

      await loadHistory();
    };

    syncApiData();
  }, []);

  const startSorting = async () => {
    if (isSorting) {
      return;
    }

    const algorithm = getAlgorithm(selectedAlgorithm);
    const { steps, metrics: finalMetrics, sortedArray } = algorithm.run(values);
    const runId = ++runTokenRef.current;

    setIsSorting(true);
    setStatusMessage(`${algorithm.label} is sorting ${values.length} bars.`);

    const startedAt = performance.now();

    for (const step of steps) {
      if (runTokenRef.current !== runId) {
        return;
      }

      setValues(step.array);
      setActiveIndices(step.active);
      setSortedIndices(step.sorted);
      setMetrics({
        comparisons: step.comparisons,
        swaps: step.swaps,
      });

      await sleep(speedToDelay(speed));
    }

    if (runTokenRef.current !== runId) {
      return;
    }

    const durationMs = Math.round(performance.now() - startedAt);

    setValues(sortedArray);
    setActiveIndices([]);
    setSortedIndices(sortedArray.map((_value, index) => index));
    setMetrics(finalMetrics);
    setIsSorting(false);
    setStatusMessage(`${algorithm.label} finished in ${durationMs} ms.`);

    try {
      await saveRun({
        algorithm: algorithm.label,
        arraySize: sortedArray.length,
        durationMs,
        comparisons: finalMetrics.comparisons,
        swaps: finalMetrics.swaps,
      });
      await loadHistory();
    } catch (_error) {
      setStatusMessage(
        `${algorithm.label} finished in ${durationMs} ms. History could not be saved.`
      );
    }
  };

  const stopSorting = () => {
    if (!isSorting) {
      return;
    }

    runTokenRef.current += 1;
    setIsSorting(false);
    setActiveIndices([]);
    setStatusMessage("Animation stopped. Generate a new array or start another run.");
  };

  const generateWhileStopped = () => {
    runTokenRef.current += 1;
    setIsSorting(false);
    generateNewArray(arraySize);
  };

  return (
    <div className="page-shell">
      <div className="page-orb orb-left" />
      <div className="page-orb orb-right" />

      <div className="app-frame">
        <header className="hero">
          <p className="eyebrow">MERN stack project</p>
          <div className="hero-copy">
            <div>
              <h1>Sorting visualiser</h1>
              <p>
                Compare how classic algorithms move through the same data set,
                then store each run in a Mongo-ready backend.
              </p>
            </div>
            <div className="status-pill">{statusMessage}</div>
          </div>
        </header>

        <section className="stats-grid">
          <StatCard label="Algorithm" value={selectedDetails.label} accent="rose" />
          <StatCard label="Complexity" value={selectedDetails.complexity} accent="teal" />
          <StatCard label="Comparisons" value={metrics.comparisons} accent="amber" />
          <StatCard label="Swaps / Writes" value={metrics.swaps} accent="ink" />
        </section>

        <main className="content-grid">
          <section className="panel visualiser-panel">
            <div className="panel-header">
              <p className="panel-kicker">Visualizer</p>
              <h2>{selectedDetails.label}</h2>
              <p className="panel-description">{selectedDetails.description}</p>
            </div>

            <VisualizerBars
              values={values}
              activeIndices={activeIndices}
              sortedIndices={sortedIndices}
            />
          </section>

          <div className="sidebar-stack">
            <ControlPanel
              algorithms={algorithms}
              selectedAlgorithm={selectedAlgorithm}
              arraySize={arraySize}
              speed={speed}
              isSorting={isSorting}
              onSelectAlgorithm={setSelectedAlgorithm}
              onArraySizeChange={setArraySize}
              onSpeedChange={setSpeed}
              onGenerate={generateWhileStopped}
              onStart={startSorting}
              onStop={stopSorting}
            />

            <section className="panel history-panel">
              <div className="panel-header">
                <p className="panel-kicker">Recent runs</p>
                <h2>Performance log</h2>
              </div>

              {history.length ? (
                <div className="history-list">
                  {history.map((run) => (
                    <article
                      className="history-item"
                      key={run._id ?? run.id ?? `${run.algorithm}-${run.createdAt}`}
                    >
                      <div>
                        <strong>{run.algorithm}</strong>
                        <p>
                          {run.arraySize} bars • {run.comparisons} comparisons • {run.swaps} swaps
                        </p>
                      </div>
                      <div className="history-meta">
                        <span>{run.durationMs} ms</span>
                        <time>{formatTimestamp(run.createdAt)}</time>
                      </div>
                    </article>
                  ))}
                </div>
              ) : (
                <p className="empty-copy">
                  No saved runs yet. Start the server and finish a sort to build history.
                </p>
              )}
            </section>
          </div>
        </main>
      </div>
    </div>
  );
}

export default App;
