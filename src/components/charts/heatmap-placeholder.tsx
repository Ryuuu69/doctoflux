"use client";

import { cn } from "@/lib/utils";

interface HeatmapPlaceholderProps {
  className?: string;
}

export function HeatmapPlaceholder({ className }: HeatmapPlaceholderProps) {
  // Generate a grid of cells with varying opacity to simulate a heatmap
  const rows = 8;
  const cols = 12;
  const cells = Array.from({ length: rows * cols }, (_, i) => {
    const x = i % cols;
    const y = Math.floor(i / cols);
    // Create a gradient pattern centered around the middle
    const cx = cols / 2;
    const cy = rows / 2;
    const dist = Math.sqrt((x - cx) ** 2 + (y - cy) ** 2);
    const max = Math.sqrt(cx ** 2 + cy ** 2);
    const intensity = Math.max(0, 1 - dist / max) + Math.random() * 0.3;
    return Math.min(1, intensity);
  });

  const getColor = (intensity: number) => {
    if (intensity > 0.7) return "bg-danger";
    if (intensity > 0.5) return "bg-warning";
    if (intensity > 0.3) return "bg-success";
    return "bg-success/30";
  };

  return (
    <div className={cn("rounded-[var(--radius-card)] overflow-hidden bg-surface border border-border-light p-4", className)}>
      <div className="grid gap-1" style={{ gridTemplateColumns: `repeat(${cols}, 1fr)` }}>
        {cells.map((intensity, i) => (
          <div
            key={i}
            className={cn(
              "aspect-square rounded-sm transition-colors",
              getColor(intensity)
            )}
            style={{ opacity: 0.3 + intensity * 0.7 }}
          />
        ))}
      </div>
      <div className="flex items-center justify-between mt-3 px-1">
        <span className="text-[10px] text-text-tertiary">Faible</span>
        <div className="flex items-center gap-1">
          <div className="w-3 h-2 rounded-sm bg-success/40" />
          <div className="w-3 h-2 rounded-sm bg-success" />
          <div className="w-3 h-2 rounded-sm bg-warning" />
          <div className="w-3 h-2 rounded-sm bg-danger" />
        </div>
        <span className="text-[10px] text-text-tertiary">Élevée</span>
      </div>
    </div>
  );
}
