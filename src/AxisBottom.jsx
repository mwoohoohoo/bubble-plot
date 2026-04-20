const TICK_LENGTH = 6;

export const AxisBottom = ({ xScale, pixelsPerTick, boundsHeight, label }) => {
  const range = xScale.range();
  const width = range[1] - range[0];
  const numberOfTicksTarget = Math.floor(width / pixelsPerTick);

  return (
    <>
      <line
        x1={range[0]}
        y1={0}
        x2={range[1]}
        y2={0}
        stroke="#08060d"
        fill="none"
      />
      {xScale.ticks(numberOfTicksTarget).map((value) => (
        <g key={value} transform={`translate(${xScale(value)}, 0)`}>
          <line y2={TICK_LENGTH} stroke="#08060d" />
          <text
            style={{
              fontSize: "12px",
              textAnchor: "middle",
              transform: "translateY(20px)",
            }}
          >
            {value}
          </text>
          <line y2={-boundsHeight} stroke="#08060d" strokeOpacity="0.1" />
        </g>
      ))}
      <text
        x={width / 2}
        y={52}
        fill="#08060d"
        fontSize="14px"
        textAnchor="middle"
        fontWeight="500"
      >
        {label}
      </text>
    </>
  );
};
