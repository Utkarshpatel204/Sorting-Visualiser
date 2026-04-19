function ControlPanel({
  algorithms,
  selectedAlgorithm,
  arraySize,
  speed,
  isSorting,
  onSelectAlgorithm,
  onArraySizeChange,
  onSpeedChange,
  onGenerate,
  onStart,
  onStop,
}) {
  return (
    <section className="panel control-panel">
      <div className="panel-header">
        <p className="panel-kicker">Controls</p>
        <h2>Shape the next sort run</h2>
      </div>

      <label className="field">
        <span>Algorithm</span>
        <select
          value={selectedAlgorithm}
          disabled={isSorting}
          onChange={(event) => onSelectAlgorithm(event.target.value)}
        >
          {algorithms.map((algorithm) => (
            <option key={algorithm.key} value={algorithm.key}>
              {algorithm.label}
            </option>
          ))}
        </select>
      </label>

      <label className="field">
        <div className="field-copy">
          <span>Array size</span>
          <strong>{arraySize} bars</strong>
        </div>
        <input
          type="range"
          min="10"
          max="90"
          step="1"
          value={arraySize}
          disabled={isSorting}
          onChange={(event) => onArraySizeChange(Number(event.target.value))}
        />
      </label>

      <label className="field">
        <div className="field-copy">
          <span>Animation speed</span>
          <strong>{speed}%</strong>
        </div>
        <input
          type="range"
          min="10"
          max="100"
          step="1"
          value={speed}
          disabled={isSorting}
          onChange={(event) => onSpeedChange(Number(event.target.value))}
        />
      </label>

      <div className="button-row">
        <button type="button" className="secondary-button" onClick={onGenerate}>
          New Array
        </button>
        <button
          type="button"
          className="primary-button"
          disabled={isSorting}
          onClick={onStart}
        >
          Start Sorting
        </button>
      </div>

      <button
        type="button"
        className="ghost-button"
        disabled={!isSorting}
        onClick={onStop}
      >
        Stop Animation
      </button>
    </section>
  );
}

export default ControlPanel;
