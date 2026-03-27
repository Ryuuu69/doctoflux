"use client";

import { cn, getCrowdLabel, getCrowdPercentage } from "@/lib/utils";
import type { CrowdLevel } from "@/lib/types";
import { motion } from "framer-motion";

interface GaugeProps {
  level: CrowdLevel;
  occupancyRate?: number;
  size?: "sm" | "md" | "lg";
  showLabel?: boolean;
  className?: string;
}

export function Gauge({
  level,
  occupancyRate,
  size = "md",
  showLabel = true,
  className,
}: GaugeProps) {
  const percentage = occupancyRate ?? getCrowdPercentage(level);
  const colorClass =
    level === "low"
      ? "bg-success"
      : level === "medium"
      ? "bg-warning"
      : "bg-danger";
  const bgClass =
    level === "low"
      ? "bg-success/15"
      : level === "medium"
      ? "bg-warning/15"
      : "bg-danger/15";

  const heights = { sm: "h-1.5", md: "h-2.5", lg: "h-4" };

  return (
    <div
      className={cn("space-y-1.5", className)}
      role="progressbar"
      aria-valuenow={percentage}
      aria-valuemin={0}
      aria-valuemax={100}
      aria-label={`Affluence : ${getCrowdLabel(level)} — ${percentage}%`}
    >
      {showLabel && (
        <div className="flex items-center justify-between">
          <span className="text-xs font-medium text-text-secondary">
            Affluence
          </span>
          <span
            className={cn(
              "text-xs font-semibold",
              level === "low" && "text-success",
              level === "medium" && "text-warning",
              level === "high" && "text-danger"
            )}
          >
            {getCrowdLabel(level)} — {percentage}%
          </span>
        </div>
      )}
      <div className={cn("w-full rounded-full overflow-hidden", bgClass, heights[size])}>
        <motion.div
          className={cn("h-full rounded-full", colorClass)}
          initial={{ width: 0 }}
          animate={{ width: `${percentage}%` }}
          transition={{ duration: 0.8, ease: [0.25, 0.46, 0.45, 0.94] }}
        />
      </div>
    </div>
  );
}

interface CircularGaugeProps {
  level: CrowdLevel;
  occupancyRate?: number;
  className?: string;
}

export function CircularGauge({ level, occupancyRate, className }: CircularGaugeProps) {
  const percentage = occupancyRate ?? getCrowdPercentage(level);
  const strokeColor =
    level === "low" ? "#10B981" : level === "medium" ? "#F59E0B" : "#EF4444";
  const circumference = 2 * Math.PI * 45;
  const offset = circumference - (percentage / 100) * circumference;

  return (
    <div
      className={cn("relative inline-flex items-center justify-center", className)}
      role="progressbar"
      aria-valuenow={percentage}
      aria-valuemin={0}
      aria-valuemax={100}
      aria-label={`Taux de remplissage : ${getCrowdLabel(level)} — ${percentage}%`}
    >
      <svg width="120" height="120" viewBox="0 0 120 120">
        <circle
          cx="60"
          cy="60"
          r="45"
          fill="none"
          stroke="#E2E8F0"
          strokeWidth="10"
          strokeLinecap="round"
        />
        <motion.circle
          cx="60"
          cy="60"
          r="45"
          fill="none"
          stroke={strokeColor}
          strokeWidth="10"
          strokeLinecap="round"
          strokeDasharray={circumference}
          initial={{ strokeDashoffset: circumference }}
          animate={{ strokeDashoffset: offset }}
          transition={{ duration: 1, ease: [0.25, 0.46, 0.45, 0.94] }}
          transform="rotate(-90 60 60)"
        />
      </svg>
      <div className="absolute flex flex-col items-center">
        <span className="text-2xl font-bold text-text-primary">{percentage}%</span>
        <span className="text-xs text-text-secondary">{getCrowdLabel(level)}</span>
      </div>
    </div>
  );
}
