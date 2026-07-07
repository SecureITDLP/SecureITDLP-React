import React from "react";
import {
  ResponsiveContainer,
  AreaChart,
  Area,
  XAxis,
  YAxis,
  Tooltip,
  CartesianGrid,
} from "recharts";

export default function OrganisationIncident({
  data = [],
  isDark,
  axisStyle,
  gridColor,
  Tip,
}) {
  // Default 6 time slots
  const defaultSlots = [
    { x: "00:00-03:59", count: 0 },
    { x: "04:00-07:59", count: 0 },
    { x: "08:00-11:59", count: 0 },
    { x: "12:00-15:59", count: 0 },
    { x: "16:00-19:59", count: 0 },
    { x: "20:00-23:59", count: 0 },
  ];

  // Merge API data with default slots
  const chartData = defaultSlots.map((slot) => {
    const item = data.find((d) => d.timeSlot === slot.x);

    return {
      ...slot,
      Endpoints: item ? item.uniqueHostCount : 0,
    };
  });

  return (
    <ResponsiveContainer width="100%" height={210}>
      <AreaChart
        data={chartData}
        margin={{
          top: 10,
          right: 30,
          left: -30,
          bottom: 5,
        }}
      >
        <defs>
          <linearGradient id="orgGrad" x1="0" y1="0" x2="0" y2="1">
            <stop
              offset="5%"
              stopColor="#7094ff"
              stopOpacity={isDark ? 0.35 : 0.25}
            />
            <stop
              offset="95%"
              stopColor="#7094ff"
              stopOpacity={0}
            />
          </linearGradient>
        </defs>

        <CartesianGrid
          strokeDasharray="3 3"
          stroke={gridColor}
          vertical={false}
        />

        <XAxis
          dataKey="x"
          interval={0}
          tickMargin={10}
          tick={axisStyle}
          axisLine={false}
          tickLine={false}
        />

        <YAxis
          allowDecimals={false}
          tick={axisStyle}
          axisLine={false}
          tickLine={false}
        />

        <Tooltip content={<Tip />} />

        <Area
          type="natural"
          dataKey="Endpoints"
          stroke="#7094ff"
          fill="url(#orgGrad)"
          strokeWidth={2.5}
          dot={{
            r: 3,
            fill: "#7094ff",
            stroke: "#ffffff",
            strokeWidth: 2,
          }}
          activeDot={{
            r: 5,
            fill: "#7094ff",
          }}
        />
      </AreaChart>
    </ResponsiveContainer>
  );
}