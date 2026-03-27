import { cn, getCrowdLabel, getCrowdColor, getCrowdBg } from "@/lib/utils";
import type { CrowdLevel } from "@/lib/types";

interface CrowdBadgeProps {
  level: CrowdLevel;
  className?: string;
}

export function CrowdBadge({ level, className }: CrowdBadgeProps) {
  return (
    <span
      className={cn(
        "inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full text-xs font-semibold",
        getCrowdBg(level),
        getCrowdColor(level),
        className
      )}
    >
      <span
        className={cn(
          "w-1.5 h-1.5 rounded-full animate-pulse-dot",
          level === "low" && "bg-success",
          level === "medium" && "bg-warning",
          level === "high" && "bg-danger"
        )}
      />
      {getCrowdLabel(level)}
    </span>
  );
}

interface StatusBadgeProps {
  isOpen: boolean;
  className?: string;
}

export function StatusBadge({ isOpen, className }: StatusBadgeProps) {
  return (
    <span
      className={cn(
        "inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full text-xs font-semibold",
        isOpen
          ? "bg-success-light text-success"
          : "bg-gray-100 text-text-tertiary",
        className
      )}
    >
      <span
        className={cn(
          "w-1.5 h-1.5 rounded-full",
          isOpen ? "bg-success" : "bg-gray-400"
        )}
      />
      {isOpen ? "Ouvert" : "Fermé"}
    </span>
  );
}

interface DutyBadgeProps {
  className?: string;
}

export function DutyBadge({ className }: DutyBadgeProps) {
  return (
    <span
      className={cn(
        "inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full text-xs font-semibold bg-secondary/10 text-secondary",
        className
      )}
    >
      De garde
    </span>
  );
}
