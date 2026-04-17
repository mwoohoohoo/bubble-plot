const TICK_LENGTH = 6;

export const AxisLeft = ({ yScale, pixelsPerTick, boundsWidth, label }) => {
  const range = yScale.range();
  const height = range[0] - range[1];
  const numberOfTicksTarget = Math.floor(height / pixelsPerTick);

  return (
    <>
      <path
        d={["M", 0, range[0], "L", 0, range[1]].join(" ")}
        fill="none"
        stroke="currentColor"
      />
      {yScale.ticks(numberOfTicksTarget).map((value) => (
        <g key={value} transform={`translate(0, ${yScale(value)})`}>
          <line x2={-TICK_LENGTH} stroke="currentColor" />
          <text
            style={{
              fontSize: "10px",
              textAnchor: "middle",
              dominantBaseline: "middle",
              transform: "translateX(-20px)",
            }}
          >
            {value}
          </text>
          <line x2={boundsWidth} stroke="currentColor" strokeOpacity="0.2" />
        </g>
      ))}
      <text
        x={-height / 2}
        y={-40}
        fill="black"
        fontSize="12px"
        textAnchor="middle"
        transform="rotate(-90)"
      >
        {label}
      </text>
    </>
  );
};
