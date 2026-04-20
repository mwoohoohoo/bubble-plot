import { scaleLinear, scaleSqrt, scaleOrdinal, schemeCategory10 } from "d3";
import { AxisBottom } from "./AxisBottom";
import { AxisLeft } from "./AxisLeft";
import Legend from "./Legend";

const width = 940;
const height = 600;
const MARGIN = {
  top: 8,
  bottom: 64,
  left: 64,
  right: 64,
};

export default function BubblePlot({ data }) {
  const boundsWidth = width - MARGIN.left - MARGIN.right;
  const boundsHeight = height - MARGIN.top - MARGIN.bottom;

  const continents = [...new Set(data.map((d) => d.continent))];

  // xScale
  const xScale = scaleLinear().domain([0, 50000]).range([0, boundsWidth]);

  // yScale
  const yScale = scaleLinear().domain([35, 85]).range([boundsHeight, 0]);

  // scaleSqrt for circle sizing
  const sizeScale = scaleSqrt().domain([199579, 1318683096]).range([2, 10]); // range of pixel size of circles

  // color scale
  const colorScale = scaleOrdinal().domain(continents).range(schemeCategory10);

  // bubbles to insert later
  const allBubbles = data.map((d, i) => (
    <circle
      key={i}
      cx={xScale(d.gdpPercap)}
      cy={yScale(d.lifeExp)}
      r={sizeScale(d.pop)}
      fill={colorScale(d.continent)}
      opacity={0.8}
    />
  ));

  return (
    <svg height={height} width={width}>
      <g transform={`translate(${MARGIN.left}, ${MARGIN.top})`}>
        <g transform={`translate(0, ${boundsHeight})`}>
          <AxisBottom
            xScale={xScale}
            pixelsPerTick={60}
            boundsHeight={boundsHeight}
            label="GDP per Capita"
          />
        </g>

        <AxisLeft
          yScale={yScale}
          pixelsPerTick={40}
          boundsWidth={boundsWidth}
          label="Life expectancy"
        />
        {allBubbles}
        <Legend
          boundsHeight={boundsHeight}
          boundsWidth={boundsWidth}
          label="Key"
          colorScale={colorScale}
          continents={continents}
        />
      </g>
    </svg>
  );
}
