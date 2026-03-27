import { clsx, type ClassValue } from "clsx";
import { twMerge } from "tailwind-merge";

export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}

export function formatDistance(meters: number): string {
  if (meters < 1000) return `${meters}m`;
  return `${(meters / 1000).toFixed(1)}km`;
}

export function formatWaitTime(minutes: number): string {
  if (minutes < 60) return `${minutes} min`;
  const h = Math.floor(minutes / 60);
  const m = minutes % 60;
  return m > 0 ? `${h}h${m.toString().padStart(2, "0")}` : `${h}h`;
}

export function getCrowdColor(level: "low" | "medium" | "high"): string {
  const colors = {
    low: "text-success",
    medium: "text-warning",
    high: "text-danger",
  };
  return colors[level];
}

export function getCrowdBg(level: "low" | "medium" | "high"): string {
  const bgs = {
    low: "bg-success-light",
    medium: "bg-warning-light",
    high: "bg-danger-light",
  };
  return bgs[level];
}

export function getCrowdLabel(level: "low" | "medium" | "high"): string {
  const labels = {
    low: "Fluide",
    medium: "Modéré",
    high: "Saturé",
  };
  return labels[level];
}

export function getCrowdPercentage(level: "low" | "medium" | "high"): number {
  const pcts = { low: 30, medium: 60, high: 90 };
  return pcts[level];
}
