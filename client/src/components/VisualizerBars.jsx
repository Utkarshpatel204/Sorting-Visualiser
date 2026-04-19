function VisualizerBars({ values, activeIndices, sortedIndices }) {
  const activeSet = new Set(activeIndices);
  const sortedSet = new Set(sortedIndices);
  const showLabels = values.length <= 24;

  return (
    <div className="bars-stage">
      <div className="bars-grid" aria-label="Sorting visualisation">
        {values.map((value, index) => {
          const isActive = activeSet.has(index);
          const isSorted = sortedSet.has(index);

          return (
            <div
              key={`${index}-${value}`}
              className={[
                "bar-column",
                isActive ? "is-active" : "",
                isSorted ? "is-sorted" : "",
              ]
                .join(" ")
                .trim()}
              style={{ height: `${value}%` }}
            >
              <span className="bar-cap" />
              {showLabels ? <span className="bar-label">{value}</span> : null}
            </div>
          );
        })}
      </div>
    </div>
  );
}

export default VisualizerBars;
