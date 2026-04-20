export default function Legend({
  boundsHeight,
  boundsWidth,
  label,
  colorScale,
  continents,
}) {
  const legendWidth = 126;
  const legendHeight = 198;
  const legendPADDING = 24;
  const legendMARGIN = {
    top: 12,
    bottom: 12,
    left: 12,
    right: 12,
  };

  // circles to insert later
  const allCircles = continents.map((d, i) => (
    <g key={i}>
      <circle
        cx={boundsWidth - legendWidth - legendMARGIN.right + legendPADDING}
        cy={
          boundsHeight -
          legendHeight -
          legendMARGIN.bottom +
          legendPADDING +
          30 * (i + 1)
        }
        r={8}
        fill={colorScale(d)}
        opacity={0.8}
      />
      <text
        x={boundsWidth - legendWidth - legendMARGIN.right + legendPADDING + 20}
        y={
          boundsHeight -
          legendHeight -
          legendMARGIN.bottom +
          legendPADDING +
          30 * (i + 1) +
          2
        }
        fill="#08060d"
        fontSize="14px"
        textAnchor="start"
        dominantBaseline="middle"
      >
        {d}
      </text>
    </g>
  ));

  return (
    <>
      <rect
        x={boundsWidth - legendWidth - legendMARGIN.right}
        y={boundsHeight - legendHeight - legendMARGIN.bottom}
        rx={4}
        height={legendHeight}
        width={legendWidth}
        stroke="#08060d"
        fill="white"
      />
      <text
        x={boundsWidth - legendWidth - legendMARGIN.right + legendPADDING}
        y={boundsHeight - legendHeight - legendMARGIN.bottom + legendPADDING}
        fill="#08060d"
        fontSize="14px"
        fontWeight="500"
        textAnchor="middle"
      >
        {label}
      </text>
      {allCircles}
    </>
  );
}
