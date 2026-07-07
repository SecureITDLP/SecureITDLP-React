import React from "react";
import {
  ResponsiveContainer,
  BarChart,
  Bar,
} from "recharts";

export default function MailIncidentChart({
  data = [],
  growth = "+25%",
}) {

  // Convert API data
const chartData = data.map((item) => ({
  date: item.date,
  v: item.count,
}));

  // Total incidents
  const totalIncidents = chartData.reduce(
    (sum, item) => sum + item.v,
    0
  );

  return (
    <div className="flex justify-between items-center h-[80px]">

      <div>
        <p className="text-lg dark:text-white">
          Total Incidents
        </p>

        <h1 className="text-2xl font-light dark:text-white">
          {totalIncidents}
        </h1>

        <p className="italic text-sm dark:text-white/60 whitespace-nowrap mt-3">
          Last update yesterday
        </p>
      </div>

      <div className="w-[250px] h-[100px]">
        <ResponsiveContainer width="100%" height="80%">
          <BarChart data={chartData}>
            <Bar
              dataKey="v"
              fill="#7586ff"
              radius={[8, 8, 0, 0]}
              barSize={14}
            />
          </BarChart>
        </ResponsiveContainer>

        <div className="text-right text-cyan-400 text-xs">
          {growth} vs Last Week
        </div>
      </div>

    </div>
  );
}