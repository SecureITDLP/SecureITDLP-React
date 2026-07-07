import React from "react";
import {
  PieChart,
  Pie,
  Cell,
  ResponsiveContainer
} from "recharts";

const FileUploadRadialChart = ({ data }) => {
  const today = new Date();
  const day = today.getDate();
  const month = today.toLocaleString("default", { month: "short" });
  return (
    <div className="flex items-center justify-between gap-4">

      {/* Chart */}
      <div
        className="relative flex-shrink-0"
        style={{ width: 140, height: 180 }}
      >
        <ResponsiveContainer width="100%" height="100%">
          <PieChart>

            {/* Outer Ring */}
            <Pie
              data={[
                { value: data[0].value },
                { value: 100 - data[0].value }
              ]}
              dataKey="value"
              startAngle={90}
              endAngle={-250}

              innerRadius={60}
              outerRadius={70}
              stroke="none"
              cornerRadius={20}
            >
              <Cell fill={data[0].color} />
              <Cell fill="#23232c" />
            </Pie>

            {/* Middle Ring */}
            <Pie
              data={[
                { value: data[1].value },
                { value: 100 - data[1].value }
              ]}
              dataKey="value"
              startAngle={90}
              endAngle={-250}

              innerRadius={44}
              outerRadius={54}
              stroke="none"
              cornerRadius={20}
            >
              <Cell fill={data[1].color} />
              <Cell fill="#23232c" />
            </Pie>

            {/* Inner Ring */}
            <Pie
              data={[
                { value: data[2].value },
                { value: 100 - data[2].value }
              ]}
              dataKey="value"
              startAngle={90}
              endAngle={-250}
              innerRadius={28}
              outerRadius={38}
              stroke="none"
              cornerRadius={20}
            >
              <Cell fill={data[2].color} />
              <Cell fill="#23232c" />
            </Pie>

          </PieChart>
        </ResponsiveContainer>

        {/* Center Text */}
        <div className="absolute inset-0 flex flex-col items-center justify-center">
          <span className="text-xl font-bold dark:text-white">
            {day}
          </span>
          <span className="text-xs dark:text-white/40">
            {month}
          </span>
        </div>
      </div>

      {/* Legend Right Side */}
      <div className="flex flex-col gap-2 flex-1">

        {data.map((item) => (
          <div
            key={item.name}
            className="flex items-center justify-between"
          >
            <div className="flex items-center gap-2">
              <span
                className="w-3 h-3 rounded-full"
                style={{
                  backgroundColor: item.color
                }}
              />

              <span className="text-xs dark:text-white/70 text-slate-600">
                {item.name}
              </span>
            </div>

            <span
              className="text-xs font-semibold"
              style={{
                color: item.color
              }}
            >
              {item.count}
            </span>
          </div>
        ))}

      </div>

    </div>
  );
};

export default FileUploadRadialChart;