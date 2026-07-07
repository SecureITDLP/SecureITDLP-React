import React from "react";
import {
  ResponsiveContainer,
  BarChart,
  Bar,
  XAxis,
  YAxis,
  Tooltip,
  CartesianGrid,
} from "recharts";

export default function PreventedApplicationChart({
  data = [],
  gridColor,
  axisStyle,
  Tip,
}) {

  const chartData = Array.isArray(data)
    ? data.map((item) => ({
        date: item.date,
        count: item.count,
      }))
    : [];

  return (
    <>
      <div className="flex items-center justify-between mb-3">
        <p className="text-[12px] font-semibold dark:text-white/80 text-slate-700">
          Prevented Application
        </p>
      </div>

      <ResponsiveContainer width="100%" height={210}>
        <BarChart
          data={chartData}
          margin={{ top: 10, right: 10, left: -38, bottom: 2 }}
        >
          <CartesianGrid
            strokeDasharray="3 3"
            stroke={gridColor}
          />

          <XAxis
            dataKey="date"
            tickFormatter={(date) => date?.slice(5)}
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

         
          <Tooltip
            content={<Tip />}
            cursor={false}
          />

          <Bar
            dataKey="count"
            fill="#7094ff"
            radius={[6, 6, 0, 0]}
            barSize={15}
          />
        </BarChart>
      </ResponsiveContainer>
    </>
  );
}