"use client";

import { cn } from "@/lib/utils";
import { Map, List } from "lucide-react";

interface ToggleGroupProps {
  value: "map" | "list";
  onChange: (value: "map" | "list") => void;
  className?: string;
}

export function ToggleGroup({ value, onChange, className }: ToggleGroupProps) {
  return (
    <div
      className={cn(
        "inline-flex bg-surface border border-border rounded-full p-1 shadow-soft",
        className
      )}
    >
      <button
        onClick={() => onChange("list")}
        className={cn(
          "flex items-center gap-1.5 px-4 py-2 rounded-full text-sm font-medium transition-all duration-200 cursor-pointer",
          value === "list"
            ? "bg-primary text-white shadow-soft"
            : "text-text-secondary hover:text-text-primary"
        )}
      >
        <List size={16} />
        Liste
      </button>
      <button
        onClick={() => onChange("map")}
        className={cn(
          "flex items-center gap-1.5 px-4 py-2 rounded-full text-sm font-medium transition-all duration-200 cursor-pointer",
          value === "map"
            ? "bg-primary text-white shadow-soft"
            : "text-text-secondary hover:text-text-primary"
        )}
      >
        <Map size={16} />
        Carte
      </button>
    </div>
  );
}
