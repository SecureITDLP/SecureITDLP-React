import React from "react";
import {
  PieChart,
  Pie,
  Cell,
  ResponsiveContainer,
} from "recharts";

const colors = {
  Email: "#1613d3",
  Network: "#0d2e88",
  Printer: "#375ab9",
  Clipboard: "#6375df",
  Drive: "#6EA2B3",
  Peripherals: "#7BBDE8",
};

const IncidentByChannelChart = ({ data, isDark }) => {
  // Convert API object to chart array
  const channelData = [
    {
      name: "Email",
      value: data?.emailIncident ?? 0,
      color: colors.Email,
    },
    {
      name: "Network",
      value: data?.networkIncident ?? 0,
      color: colors.Network,
    },
    {
      name: "Printer",
      value: data?.printerIncident ?? 0,
      color: colors.Printer,
    },
    {
      name: "Clipboard",
      value: data?.clipboardIncident ?? 0,
      color: colors.Clipboard,
    },
    {
      name: "Drive",
      value: data?.driveIncident ?? 0,
      color: colors.Drive,
    },
    {
      name: "Peripherals",
      value: data?.peripheralIncident ?? 0,
      color: colors.Peripherals,
    },
  ];

  const total = channelData.reduce((sum, item) => sum + item.value, 0);

  return (
    <div className="flex items-center justify-between gap-4">
      {/* Chart Left */}
      <div
        className="relative flex-shrink-0"
        style={{
          width: 170,
          height: 170,
        }}
      >
        <ResponsiveContainer width="100%" height="100%">
          <PieChart>
            <Pie
              data={channelData}
              dataKey="value"
              cx="50%"
              cy="50%"
              innerRadius={60}
              outerRadius={75}
              paddingAngle={3}
              cornerRadius={12}
              stroke="none"
            >
              {channelData.map((entry, index) => (
                <Cell
                  key={index}
                  fill={entry.color}
                />
              ))}
            </Pie>
          </PieChart>
        </ResponsiveContainer>

        {/* Center Circle */}
        <div
          className="absolute top-1/2 left-1/2 rounded-full flex flex-col items-center justify-center"
          style={{
            width: 95,
            height: 95,
            transform: "translate(-50%, -50%)",
            background: isDark ? "#111827" : "#ffffff",
            boxShadow: "0 0 10px rgba(0,0,0,0.15)",
          }}
        >
          <span
            className="font-bold"
            style={{
              fontSize: "24px",
              color: isDark ? "#fff" : "#111827",
            }}
          >
            {total}
          </span>

          <span
            style={{
              fontSize: "11px",
              color: "#94a3b8",
            }}
          >
            Incidents
          </span>
        </div>
      </div>

      {/* Legend Right */}
      <div className="flex flex-col gap-3 flex-1">
        {channelData.map((item) => (
          <div
            key={item.name}
            className="flex items-center justify-between"
          >
            <div className="flex items-center gap-2">
              <span
                className="w-3 h-3 rounded-full"
                style={{
                  backgroundColor: item.color,
                }}
              />

              <span className="text-xs dark:text-white/70 text-slate-600">
                {item.name}
              </span>
            </div>

            <span
              className="text-xs font-semibold"
              style={{
                color: item.color,
              }}
            >
              {item.value}
            </span>
          </div>
        ))}
      </div>
    </div>
  );
};

export default IncidentByChannelChart;