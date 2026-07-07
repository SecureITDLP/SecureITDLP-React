import React from "react";
import {
  ResponsiveContainer,
  AreaChart,
  Area,
  XAxis,
  YAxis,
  Tooltip,
} from "recharts";

export default function ClipboardIncident({
  data,
  isDark,
  axisStyle,
  Tip,
  total = 670,
}) {
  return (
    <>
      <div className="flex items-baseline gap-1 mb-4">
        <span className="text-4xl font-bold dark:text-white text-slate-800">
          {total}
        </span>

        <span className="text-emerald-400 text-sm font-bold">
          ↑
        </span>
      </div>

      <ResponsiveContainer width="100%" height={160}>
        <AreaChart
          data={data}
          margin={{ top: 8, right: 8, left: -10, bottom: 0 }}
        >
          <defs>
            <linearGradient
              id="clipGrad"
              x1="0"
              y1="0"
              x2="0"
              y2="1"
            >
              <stop
                offset="5%"
                stopColor="#22c55e"
                stopOpacity={isDark ? 0.35 : 0.18}
              />
              <stop
                offset="95%"
                stopColor="#22c55e"
                stopOpacity={0}
              />
            </linearGradient>
          </defs>

          <XAxis
            dataKey="x"
            tick={axisStyle}
            axisLine={false}
            tickLine={false}
          />

          <YAxis
            tickFormatter={(v) => `${v}%`}
            tick={axisStyle}
            axisLine={false}
            tickLine={false}
          />

          <Tooltip content={<Tip />} />

          <Area
            type="monotone"
            dataKey="v"
            stroke="#22c55e"
            fill="url(#clipGrad)"
            strokeWidth={3}
            dot={false}
            name="%"
          />
        </AreaChart>
      </ResponsiveContainer>
    </>
  );
}