"use client";

import {
  AreaChart,
  Area,
  XAxis,
  YAxis,
  ResponsiveContainer,
  Tooltip,
} from "recharts";
import type { HourlyData } from "@/lib/types";

interface AffluenceHistoryProps {
  data: HourlyData[];
  className?: string;
}

export function AffluenceHistory({ data, className }: AffluenceHistoryProps) {
  return (
    <div className={className}>
      <ResponsiveContainer width="100%" height={140}>
        <AreaChart data={data}>
          <defs>
            <linearGradient id="affluenceGradient" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stopColor="#0F766E" stopOpacity={0.2} />
              <stop offset="100%" stopColor="#0F766E" stopOpacity={0} />
            </linearGradient>
          </defs>
          <XAxis
            dataKey="hour"
            axisLine={false}
            tickLine={false}
            tick={{ fontSize: 11, fill: "#64748B" }}
          />
          <YAxis hide domain={[0, 100]} />
          <Tooltip
            contentStyle={{
              background: "#FFFFFF",
              border: "1px solid #E2E8F0",
              borderRadius: "12px",
              boxShadow: "0 4px 16px -2px rgba(0,0,0,0.06)",
              fontSize: "12px",
            }}
            formatter={(value) => [`${value}%`, "Affluence"]}
          />
          <Area
            type="monotone"
            dataKey="value"
            stroke="#0F766E"
            strokeWidth={2}
            fill="url(#affluenceGradient)"
          />
        </AreaChart>
      </ResponsiveContainer>
    </div>
  );
}
