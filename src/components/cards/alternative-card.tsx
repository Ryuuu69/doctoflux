"use client";

import { cn, formatDistance, formatWaitTime } from "@/lib/utils";
import { CATEGORY_LABELS } from "@/lib/constants";
import { CrowdBadge } from "@/components/ui/badge";
import type { Structure } from "@/lib/types";
import { Clock, MapPin, ChevronRight } from "lucide-react";
import Link from "next/link";

interface AlternativeCardProps {
  structure: Structure;
  comparedWaitTime?: number;
}

export function AlternativeCard({ structure, comparedWaitTime }: AlternativeCardProps) {
  const timeSaved = comparedWaitTime
    ? comparedWaitTime - structure.waitTime
    : undefined;

  return (
    <Link href={`/structure/${structure.id}`}>
      <div className="flex items-center gap-3.5 p-4 bg-surface rounded-2xl border border-border-light shadow-soft hover:shadow-card transition-all duration-200 hover:-translate-y-0.5 cursor-pointer">
        <div className="flex-1 min-w-0">
          <div className="flex items-center gap-2">
            <h4 className="font-semibold text-sm text-text-primary truncate">
              {structure.name}
            </h4>
            <CrowdBadge level={structure.crowdLevel} className="text-[10px] px-2 py-0.5" />
          </div>
          <p className="text-xs text-text-secondary mt-0.5">
            {CATEGORY_LABELS[structure.category]}
          </p>
          <div className="flex items-center gap-3 mt-1.5 text-xs text-text-secondary">
            <span className="flex items-center gap-1">
              <MapPin size={12} />
              {formatDistance(structure.distance)}
            </span>
            <span className="flex items-center gap-1">
              <Clock size={12} />
              ~{formatWaitTime(structure.waitTime)}
            </span>
          </div>
        </div>
        <div className="flex flex-col items-end gap-1 shrink-0">
          {timeSaved && timeSaved > 0 && (
            <span className="text-xs font-semibold text-success bg-success-light px-2 py-0.5 rounded-full">
              -{timeSaved} min
            </span>
          )}
          <ChevronRight size={18} className="text-text-tertiary" />
        </div>
      </div>
    </Link>
  );
}
