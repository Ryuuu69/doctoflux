"use client";

import { BottomSheet } from "@/components/ui/bottom-sheet";
import { CrowdBadge, StatusBadge } from "@/components/ui/badge";
import { Gauge } from "@/components/ui/gauge";
import { Button } from "@/components/ui/button";
import { formatDistance, formatWaitTime } from "@/lib/utils";
import { CATEGORY_LABELS } from "@/lib/constants";
import type { Structure } from "@/lib/types";
import { MapPin, Clock, Phone, Navigation, ChevronRight } from "lucide-react";
import Link from "next/link";

interface MapBottomSheetProps {
  structure: Structure | null;
  open: boolean;
  onClose: () => void;
}

export function MapBottomSheet({ structure, open, onClose }: MapBottomSheetProps) {
  if (!structure) return null;

  return (
    <BottomSheet open={open} onClose={onClose}>
      <div className="space-y-4">
        <div className="flex items-start justify-between">
          <div>
            <h3 className="text-lg font-semibold text-text-primary">
              {structure.name}
            </h3>
            <p className="text-sm text-text-secondary">
              {CATEGORY_LABELS[structure.category]}
            </p>
          </div>
          <StatusBadge isOpen={structure.isOpen} />
        </div>

        <div className="flex items-center gap-4 text-sm text-text-secondary">
          <span className="flex items-center gap-1.5">
            <MapPin size={14} className="text-text-tertiary" />
            {formatDistance(structure.distance)}
          </span>
          <span className="flex items-center gap-1.5">
            <Clock size={14} className="text-text-tertiary" />
            ~{formatWaitTime(structure.waitTime)}
          </span>
          <CrowdBadge level={structure.crowdLevel} />
        </div>

        <Gauge
          level={structure.crowdLevel}
          occupancyRate={structure.occupancyRate}
          size="md"
        />

        <div className="flex gap-2">
          <Button variant="outline" size="sm" className="flex-1">
            <Phone size={15} />
            Appeler
          </Button>
          <Button variant="outline" size="sm" className="flex-1">
            <Navigation size={15} />
            Itinéraire
          </Button>
          <Link href={`/structure/${structure.id}`} className="flex-1">
            <Button variant="primary" size="sm" className="w-full">
              Détails
              <ChevronRight size={15} />
            </Button>
          </Link>
        </div>
      </div>
    </BottomSheet>
  );
}
