import React from "react";

export default function PrinterIncidentChart({
  totalIncidents,
  peakDay 
}) {
  return (
    <div className="flex justify-between items-center h-[80px]">

      {/* Left Section */}
      <div className="grid grid-cols-2 gap-x-16 gap-y-6">

        <div className="text-1g dark:text-white">
          Total Incidents :
          <br></br> {totalIncidents}
        </div>

        <div className="text-1g dark:text-white">
          Peak Day: 
          <br></br>{peakDay}
        </div>

        <div className="col-span-2">
          <p className="italic text-sm dark:text-white/60 whitespace-nowrap">
            Last update yesterday
          </p>
        </div>

      </div>

      {/* Right Circular Gauge */}
      <div className="flex flex-col items-center">

        <div
          className="relative"
          style={{ width: 120, height: 120, marginTop:-20 }}
        >
          <svg
            viewBox="0 0 120 120"
            className="w-full h-full -rotate-[135deg]"
          >
            {/* Background Ring */}
            <circle
              cx="60"
              cy="60"
              r="40"
              fill="none"
              stroke="#2f2f2f"
              strokeWidth="8"
            />

            {/* Active Ring */}
            <circle
              cx="60"
              cy="60"
              r="40"
              fill="none"
              stroke="#17d35f"
              strokeWidth="8"
              strokeLinecap="round"
              strokeDasharray="190 60"
            />
          </svg>

          {/* Center Text */}
          <div className="absolute inset-0 flex flex-col items-center justify-center">
            <div className="text-3xl font-bold dark:text-white">
              {totalIncidents}
            </div>

            <div className="text-sm dark:text-white/70">
              Incidents
            </div>
          </div>

        </div>

      </div>

    </div>
  );
}