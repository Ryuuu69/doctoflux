"use client";

import { Card } from "@/components/ui/card";
import { CrowdBadge, StatusBadge, DutyBadge } from "@/components/ui/badge";
import { Gauge } from "@/components/ui/gauge";
import { Button } from "@/components/ui/button";
import { formatDistance, formatWaitTime } from "@/lib/utils";
import { CATEGORY_LABELS } from "@/lib/constants";
import type { Structure } from "@/lib/types";
import {
  Clock,
  MapPin,
  ChevronRight,
  Stethoscope,
  Pill,
  Baby,
  SmilePlus,
  Activity,
  Eye,
  HeartPulse,
  Scan,
} from "lucide-react";
import Link from "next/link";

const ICON_MAP: Record<string, React.ElementType> = {
  generaliste: Stethoscope,
  pharmacie: Pill,
  pediatre: Baby,
  dentiste: SmilePlus,
  kine: Activity,
  ophtalmo: Eye,
  dermatologue: Scan,
  cardiologue: HeartPulse,
};

interface ProfessionalCardProps {
  structure: Structure;
}

export function ProfessionalCard({ structure }: ProfessionalCardProps) {
  const Icon = ICON_MAP[structure.category] || Stethoscope;

  return (
    <Card hover>
      <div className="flex items-start gap-3.5">
        <div className="w-11 h-11 rounded-2xl bg-primary/8 flex items-center justify-center shrink-0">
          <Icon size={20} className="text-primary" />
        </div>
        <div className="flex-1 min-w-0">
          <div className="flex items-start justify-between gap-2">
            <div className="min-w-0">
              <h3 className="font-semibold text-text-primary text-[15px] truncate">
                {structure.name}
              </h3>
              <p className="text-xs text-text-secondary mt-0.5">
                {CATEGORY_LABELS[structure.category]}
              </p>
            </div>
            <div className="flex items-center gap-1.5 shrink-0">
              <StatusBadge isOpen={structure.isOpen} />
              {structure.isOnDuty && <DutyBadge />}
            </div>
          </div>

          <div className="flex items-center gap-3 mt-2.5 text-xs text-text-secondary">
            <span className="flex items-center gap-1">
              <MapPin size={13} className="text-text-tertiary" />
              {formatDistance(structure.distance)}
            </span>
            {structure.isOpen && (
              <span className="flex items-center gap-1">
                <Clock size={13} className="text-text-tertiary" />
                ~{formatWaitTime(structure.waitTime)}
              </span>
            )}
            <CrowdBadge level={structure.crowdLevel} />
          </div>

          <div className="mt-3">
            <Gauge
              level={structure.crowdLevel}
              occupancyRate={structure.occupancyRate}
              size="sm"
              showLabel={false}
            />
          </div>

          <div className="mt-3.5">
            <Link href={`/structure/${structure.id}`}>
              <Button variant="outline" size="sm" className="w-full">
                Voir détails
                <ChevronRight size={15} />
              </Button>
            </Link>
          </div>
        </div>
      </div>
    </Card>
  );
}
