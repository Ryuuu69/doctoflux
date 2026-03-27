"use client";

import { cn } from "@/lib/utils";

interface ChipProps {
  label: string;
  selected?: boolean;
  onClick?: () => void;
  icon?: React.ReactNode;
  className?: string;
}

export function Chip({ label, selected = false, onClick, icon, className }: ChipProps) {
  return (
    <button
      onClick={onClick}
      className={cn(
        "inline-flex items-center gap-1.5 px-4 py-2 rounded-[var(--radius-chip)] text-sm font-medium transition-all duration-200 whitespace-nowrap cursor-pointer",
        "active:scale-[0.96]",
        selected
          ? "bg-primary text-white shadow-soft"
          : "bg-surface text-text-secondary border border-border hover:border-primary/30 hover:text-primary",
        className
      )}
    >
      {icon}
      {label}
    </button>
  );
}
