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
  Pill,
  Users,
  Clock,
  TrendingUp,
  Minus,
  Plus,
  Activity,
  Shield,
  CheckCircle2,
  AlertTriangle,
} from "lucide-react";
import Link from "next/link";

const defaultPeakHours = [
  { hour: 8, level: 40 },
  { hour: 9, level: 70 },
  { hour: 10, level: 90 },
  { hour: 11, level: 85 },
  { hour: 12, level: 55 },
  { hour: 13, level: 35 },
  { hour: 14, level: 50 },
  { hour: 15, level: 65 },
  { hour: 16, level: 75 },
  { hour: 17, level: 80 },
  { hour: 18, level: 60 },
  { hour: 19, level: 30 },
  { hour: 20, level: 20 },
];

const SERVICES = [
  { name: "Vaccination", enabled: true },
  { name: "Test antigénique", enabled: true },
  { name: "Conseil dermatologie", enabled: false },
  { name: "Orthopédie", enabled: true },
  { name: "Matériel médical", enabled: false },
];

export default function PharmacyDashboardPage() {
  const [crowdLevel, setCrowdLevel] = useState<CrowdLevel>("medium");
  const [waitTime, setWaitTime] = useState(12);
  const [queueStatus, setQueueStatus] = useState<"busy" | "calm">("busy");
  const [services, setServices] = useState(SERVICES);
  const { showToast } = useToast();

  const handleCrowdUpdate = (level: CrowdLevel) => {
    setCrowdLevel(level);
    showToast(`Affluence mise à jour : ${getCrowdLabel(level)}`);
  };

  const adjustWaitTime = (delta: number) => {
    setWaitTime((prev) => Math.max(0, prev + delta));
  };

  const toggleService = (index: number) => {
    setServices((prev) =>
      prev.map((s, i) => (i === index ? { ...s, enabled: !s.enabled } : s))
    );
  };

  return (
    <div className="min-h-screen bg-background">
      {/* Header */}
      <header className="sticky top-0 z-40 bg-surface/80 backdrop-blur-xl border-b border-border-light">
        <div className="flex items-center justify-between px-5 py-3 max-w-2xl mx-auto">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-2xl bg-primary/10 flex items-center justify-center">
              <Pill size={20} className="text-primary" />
            </div>
            <div>
              <h1 className="text-base font-semibold text-text-primary">
                Votre officine
              </h1>
              <p className="text-xs text-text-secondary">
                Pharmacie Centrale
              </p>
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
        {/* Current state + queue status */}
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
            <p className="text-sm text-text-secondary mt-1">État actuel de la pharmacie</p>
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

        {/* Queue status toggle */}
        <Card>
          <h3 className="text-sm font-semibold text-text-primary mb-3">
            État de la file
          </h3>
          <div className="grid grid-cols-2 gap-2.5">
            <button
              onClick={() => {
                setQueueStatus("busy");
                showToast("Statut : Très fréquentée");
              }}
              className={cn(
                "flex items-center justify-center gap-2 py-3.5 rounded-2xl border-2 text-sm font-semibold transition-all cursor-pointer",
                queueStatus === "busy"
                  ? "border-warning bg-warning-light text-warning"
                  : "border-border bg-surface text-text-secondary"
              )}
            >
              <AlertTriangle size={16} />
              Très fréquentée
            </button>
            <button
              onClick={() => {
                setQueueStatus("calm");
                showToast("Statut : Retour au calme");
              }}
              className={cn(
                "flex items-center justify-center gap-2 py-3.5 rounded-2xl border-2 text-sm font-semibold transition-all cursor-pointer",
                queueStatus === "calm"
                  ? "border-success bg-success-light text-success"
                  : "border-border bg-surface text-text-secondary"
              )}
            >
              <CheckCircle2 size={16} />
              Retour au calme
            </button>
          </div>
        </Card>

        {/* Wait time stepper */}
        <Card>
          <div className="flex items-center justify-between">
            <div>
              <h3 className="text-sm font-semibold text-text-primary">
                Temps moyen en file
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
            label="Clients aujourd'hui"
            value={128}
            icon={<Users size={18} className="text-primary" />}
            trend="up"
            change={5}
          />
          <DashboardStatCard
            label="Temps moy. file"
            value="12 min"
            icon={<Clock size={18} className="text-primary" />}
            trend="stable"
            change={0}
          />
        </div>

        {/* Pharmacy guard */}
        <Card className="border-secondary/20 bg-secondary/5">
          <div className="flex items-center gap-3">
            <Shield size={20} className="text-secondary" />
            <div>
              <h3 className="text-sm font-semibold text-secondary">
                Service de garde
              </h3>
              <p className="text-xs text-text-secondary mt-0.5">
                Vous n&apos;êtes pas de garde aujourd&apos;hui
              </p>
            </div>
          </div>
        </Card>

        {/* Services toggle */}
        <Card>
          <h3 className="text-sm font-semibold text-text-primary mb-3">
            Services disponibles
          </h3>
          <div className="space-y-2.5">
            {services.map((service, i) => (
              <div
                key={service.name}
                className="flex items-center justify-between py-2 border-b border-border-light last:border-0"
              >
                <span className="text-sm text-text-primary">{service.name}</span>
                <button
                  onClick={() => toggleService(i)}
                  className={cn(
                    "relative w-11 h-6 rounded-full transition-colors cursor-pointer",
                    service.enabled ? "bg-primary" : "bg-border"
                  )}
                >
                  <div
                    className={cn(
                      "absolute top-0.5 w-5 h-5 rounded-full bg-white shadow-soft transition-transform",
                      service.enabled ? "translate-x-5.5" : "translate-x-0.5"
                    )}
                  />
                </button>
              </div>
            ))}
          </div>
        </Card>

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
      </main>
    </div>
  );
}
