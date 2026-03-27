"use client";

import { useState } from "react";
import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Gauge } from "@/components/ui/gauge";
import { DashboardStatCard } from "@/components/cards/kpi-card";
import { PeakHoursChart } from "@/components/charts/peak-hours-chart";
import { AffluenceHistory } from "@/components/charts/affluence-history";
import { useToast } from "@/components/ui/toast";
import { MOCK_HOURLY_DATA } from "@/lib/constants";
import type { CrowdLevel } from "@/lib/types";
import { cn, getCrowdLabel } from "@/lib/utils";
import { motion } from "framer-motion";
import {
  Stethoscope,
  Users,
  Clock,
  TrendingUp,
  Minus,
  Plus,
  Activity,
} from "lucide-react";
import Link from "next/link";

const defaultPeakHours = [
  { hour: 8, level: 30 },
  { hour: 9, level: 65 },
  { hour: 10, level: 85 },
  { hour: 11, level: 90 },
  { hour: 12, level: 45 },
  { hour: 13, level: 25 },
  { hour: 14, level: 55 },
  { hour: 15, level: 70 },
  { hour: 16, level: 80 },
  { hour: 17, level: 75 },
  { hour: 18, level: 50 },
  { hour: 19, level: 20 },
];

const HISTORY_LOG = [
  { time: "08:30", status: "Fluide", level: "low" as CrowdLevel },
  { time: "09:45", status: "Modéré", level: "medium" as CrowdLevel },
  { time: "11:00", status: "Saturé", level: "high" as CrowdLevel },
  { time: "12:30", status: "Modéré", level: "medium" as CrowdLevel },
  { time: "14:00", status: "Fluide", level: "low" as CrowdLevel },
];

export default function ProfessionalDashboardPage() {
  const [crowdLevel, setCrowdLevel] = useState<CrowdLevel>("medium");
  const [waitTime, setWaitTime] = useState(20);
  const { showToast } = useToast();

  const handleCrowdUpdate = (level: CrowdLevel) => {
    setCrowdLevel(level);
    showToast(`Affluence mise à jour : ${getCrowdLabel(level)}`);
  };

  const adjustWaitTime = (delta: number) => {
    setWaitTime((prev) => Math.max(0, prev + delta));
  };

  return (
    <div className="min-h-screen bg-background">
      {/* Header */}
      <header className="sticky top-0 z-40 bg-surface/80 backdrop-blur-xl border-b border-border-light">
        <div className="flex items-center justify-between px-5 py-3 max-w-2xl mx-auto">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-2xl bg-primary/10 flex items-center justify-center">
              <Stethoscope size={20} className="text-primary" />
            </div>
            <div>
              <h1 className="text-base font-semibold text-text-primary">
                Votre cabinet
              </h1>
              <p className="text-xs text-text-secondary">Cabinet Dr. Martin</p>
            </div>
          </div>
          <Link href="/home">
            <Button variant="ghost" size="sm">
              Vue patient
            </Button>
          </Link>
        </div>
      </header>

      <main className="px-5 pt-5 pb-12 max-w-2xl mx-auto space-y-5">
        {/* Current state card */}
        <motion.div
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.3 }}
        >
          <Card
            className={cn(
              "text-center py-8 border-2 transition-colors duration-300",
              crowdLevel === "low" && "border-success/30 bg-success-light/30",
              crowdLevel === "medium" && "border-warning/30 bg-warning-light/30",
              crowdLevel === "high" && "border-danger/30 bg-danger-light/30"
            )}
          >
            <div
              className={cn(
                "inline-flex items-center justify-center w-16 h-16 rounded-full mb-4",
                crowdLevel === "low" && "bg-success/15",
                crowdLevel === "medium" && "bg-warning/15",
                crowdLevel === "high" && "bg-danger/15"
              )}
            >
              <Activity
                size={32}
                className={cn(
                  crowdLevel === "low" && "text-success",
                  crowdLevel === "medium" && "text-warning",
                  crowdLevel === "high" && "text-danger"
                )}
              />
            </div>
            <h2
              className={cn(
                "text-2xl font-bold",
                crowdLevel === "low" && "text-success",
                crowdLevel === "medium" && "text-warning",
                crowdLevel === "high" && "text-danger"
              )}
            >
              {getCrowdLabel(crowdLevel)}
            </h2>
            <p className="text-sm text-text-secondary mt-1">État actuel du cabinet</p>
          </Card>
        </motion.div>

        {/* 3 crowd level buttons */}
        <div className="grid grid-cols-3 gap-2.5">
          {(["low", "medium", "high"] as CrowdLevel[]).map((level) => (
            <Button
              key={level}
              variant={
                level === "low"
                  ? "success"
                  : level === "medium"
                  ? "warning"
                  : "danger"
              }
              size="lg"
              className={cn(
                "flex-col gap-1 h-auto py-4",
                crowdLevel === level
                  ? "ring-2 ring-offset-2 ring-offset-background"
                  : "opacity-70"
              )}
              onClick={() => handleCrowdUpdate(level)}
            >
              <span className="text-base font-bold">{getCrowdLabel(level)}</span>
            </Button>
          ))}
        </div>

        {/* Wait time stepper */}
        <Card>
          <div className="flex items-center justify-between">
            <div>
              <h3 className="text-sm font-semibold text-text-primary">
                Temps d&apos;attente estimé
              </h3>
              <p className="text-xs text-text-secondary mt-0.5">
                Ajustez par incréments de 5 min
              </p>
            </div>
            <div className="flex items-center gap-3">
              <button
                onClick={() => adjustWaitTime(-5)}
                className="w-10 h-10 rounded-full bg-background border border-border flex items-center justify-center hover:bg-border-light transition-colors cursor-pointer"
              >
                <Minus size={16} className="text-text-primary" />
              </button>
              <span className="text-2xl font-bold text-text-primary w-16 text-center">
                {waitTime}
                <span className="text-xs font-medium text-text-secondary ml-0.5">
                  min
                </span>
              </span>
              <button
                onClick={() => adjustWaitTime(5)}
                className="w-10 h-10 rounded-full bg-background border border-border flex items-center justify-center hover:bg-border-light transition-colors cursor-pointer"
              >
                <Plus size={16} className="text-text-primary" />
              </button>
            </div>
          </div>
        </Card>

        {/* Stats row */}
        <div className="grid grid-cols-2 gap-3">
          <DashboardStatCard
            label="Patients aujourd'hui"
            value={34}
            icon={<Users size={18} className="text-primary" />}
            trend="up"
            change={12}
          />
          <DashboardStatCard
            label="Temps moy. attente"
            value="18 min"
            icon={<Clock size={18} className="text-primary" />}
            trend="down"
            change={-8}
          />
        </div>

        {/* Affluence gauge */}
        <Card>
          <h3 className="text-sm font-semibold text-text-primary mb-3">
            Taux de remplissage
          </h3>
          <Gauge level={crowdLevel} size="lg" />
        </Card>

        {/* Affluence history today */}
        <Card>
          <div className="flex items-center gap-2 mb-3">
            <TrendingUp size={16} className="text-primary" />
            <h3 className="text-sm font-semibold text-text-primary">
              Évolution du jour
            </h3>
          </div>
          <AffluenceHistory data={MOCK_HOURLY_DATA} />
        </Card>

        {/* Peak hours */}
        <Card>
          <h3 className="text-sm font-semibold text-text-primary mb-3">
            Pics horaires
          </h3>
          <PeakHoursChart data={defaultPeakHours} />
        </Card>

        {/* Today's history log */}
        <Card>
          <h3 className="text-sm font-semibold text-text-primary mb-3">
            Historique du jour
          </h3>
          <div className="space-y-2">
            {HISTORY_LOG.map((entry, i) => (
              <div
                key={i}
                className="flex items-center justify-between py-2 border-b border-border-light last:border-0"
              >
                <span className="text-sm text-text-secondary">{entry.time}</span>
                <span
                  className={cn(
                    "text-sm font-medium px-2.5 py-0.5 rounded-full",
                    entry.level === "low" && "bg-success-light text-success",
                    entry.level === "medium" && "bg-warning-light text-warning",
                    entry.level === "high" && "bg-danger-light text-danger"
                  )}
                >
                  {entry.status}
                </span>
              </div>
            ))}
          </div>
        </Card>
      </main>
    </div>
  );
}
