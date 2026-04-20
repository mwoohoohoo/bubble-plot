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
        stroke="#08060d"
      />
      {yScale.ticks(numberOfTicksTarget).map((value) => (
        <g key={value} transform={`translate(0, ${yScale(value)})`}>
          <line x2={-TICK_LENGTH} stroke="#08060d" />
          <text
            style={{
              fontSize: "12px",
              textAnchor: "middle",
              dominantBaseline: "middle",
              transform: "translateX(-20px)",
            }}
          >
            {value}
          </text>
          <line x2={boundsWidth} stroke="#08060d" strokeOpacity="0.2" />
        </g>
      ))}
      <text
        x={-height / 2}
        y={-48}
        fill="#08060d"
        fontSize="14px"
        fontWeight="500"
        textAnchor="middle"
        transform="rotate(-90)"
      >
        {label}
      </text>
    </>
  );
};
