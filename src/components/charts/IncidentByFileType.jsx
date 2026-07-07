import React from "react";

export default function IncidentByFileType({ data = [] }) {
  return (
    <div className="flex flex-col gap-4 mt-2">
      {data.map((item) => (
        <div
          key={item.type}
          className="grid grid-cols-[35px_1fr_40px] items-center gap-3"
        >
          {/* File Type */}
          <span className="text-sm dark:text-white/50 text-slate-500">
            {item.type}
          </span>

          {/* Progress Bar */}
          <div className="h-1.5 rounded-full dark:bg-[#071538] bg-slate-200 overflow-hidden">
            <div
              className="h-full rounded-full transition-all duration-500"
              style={{
                width: `${item.pct}%`,
                backgroundColor: item.color,
              }}
            />
          </div>

          {/* Percentage */}
          <span
            className="text-right text-sm font-medium"
            style={{ color: item.color }}
          >
            {item.pct}%
          </span>
        </div>
      ))}
    </div>
  );
}