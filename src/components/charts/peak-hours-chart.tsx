"use client";

import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  ResponsiveContainer,
  Cell,
} from "recharts";

interface PeakHoursChartProps {
  data: { hour: number; level: number }[];
  currentHour?: number;
  className?: string;
}

export function PeakHoursChart({
  data,
  currentHour = new Date().getHours(),
  className,
}: PeakHoursChartProps) {
  const getColor = (level: number, hour: number) => {
    if (hour === currentHour) return "#0F766E";
    if (level >= 75) return "#EF4444";
    if (level >= 50) return "#F59E0B";
    return "#10B981";
  };

  return (
    <div className={className}>
      <ResponsiveContainer width="100%" height={160}>
        <BarChart data={data} barCategoryGap="20%">
          <XAxis
            dataKey="hour"
            axisLine={false}
            tickLine={false}
            tick={{ fontSize: 11, fill: "#64748B" }}
            tickFormatter={(h: number) => `${h}h`}
          />
          <YAxis hide domain={[0, 100]} />
          <Bar dataKey="level" radius={[6, 6, 0, 0]}>
            {data.map((entry, index) => (
              <Cell
                key={index}
                fill={getColor(entry.level, entry.hour)}
                opacity={entry.hour === currentHour ? 1 : 0.7}
              />
            ))}
          </Bar>
        </BarChart>
      </ResponsiveContainer>
    </div>
  );
}
