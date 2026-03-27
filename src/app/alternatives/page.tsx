"use client";

import { useState, useMemo } from "react";
import { MobileLayout } from "@/components/layout/mobile-layout";
import { AlternativeCard } from "@/components/cards/alternative-card";
import { Chip } from "@/components/ui/chip";
import { MOCK_STRUCTURES } from "@/lib/constants";
import { motion } from "framer-motion";
import { ArrowLeftRight, Sparkles } from "lucide-react";

type SortKey = "distance" | "waitTime" | "occupancyRate";

const SORT_OPTIONS: { key: SortKey; label: string }[] = [
  { key: "distance", label: "Distance" },
  { key: "waitTime", label: "Attente" },
  { key: "occupancyRate", label: "Disponibilité" },
];

export default function AlternativesPage() {
  const [sortBy, setSortBy] = useState<SortKey>("waitTime");

  const maxWait = Math.max(
    ...MOCK_STRUCTURES.filter((s) => s.isOpen).map((s) => s.waitTime)
  );

  const alternatives = useMemo(() => {
    const open = MOCK_STRUCTURES.filter((s) => s.isOpen);
    return [...open].sort((a, b) => {
      if (sortBy === "distance") return a.distance - b.distance;
      if (sortBy === "waitTime") return a.waitTime - b.waitTime;
      return a.occupancyRate - b.occupancyRate;
    });
  }, [sortBy]);

  return (
    <MobileLayout topBarProps={{ title: "Alternatives" }}>
      <div className="px-5 pt-4 space-y-5">
        {/* Header */}
        <div className="flex items-center gap-2.5">
          <div className="w-10 h-10 rounded-2xl bg-primary/8 flex items-center justify-center">
            <ArrowLeftRight size={20} className="text-primary" />
          </div>
          <div>
            <h2 className="text-lg font-semibold text-text-primary">
              Moins d&apos;attente à proximité
            </h2>
            <p className="text-xs text-text-secondary">
              {alternatives.length} structures disponibles
            </p>
          </div>
        </div>

        {/* Sort chips */}
        <div className="flex gap-2">
          {SORT_OPTIONS.map((opt) => (
            <Chip
              key={opt.key}
              label={opt.label}
              selected={sortBy === opt.key}
              onClick={() => setSortBy(opt.key)}
            />
          ))}
        </div>

        {/* Results */}
        <motion.div
          className="space-y-2.5"
          initial="hidden"
          animate="visible"
          variants={{
            visible: { transition: { staggerChildren: 0.04 } },
          }}
        >
          {alternatives.length > 0 ? (
            alternatives.map((structure) => (
              <motion.div
                key={structure.id}
                variants={{
                  hidden: { opacity: 0, y: 10 },
                  visible: { opacity: 1, y: 0 },
                }}
              >
                <AlternativeCard
                  structure={structure}
                  comparedWaitTime={maxWait}
                />
              </motion.div>
            ))
          ) : (
            <EmptyState />
          )}
        </motion.div>
      </div>
    </MobileLayout>
  );
}

function EmptyState() {
  return (
    <div className="flex flex-col items-center justify-center py-16 text-center">
      <div className="w-16 h-16 rounded-full bg-primary/8 flex items-center justify-center mb-4">
        <Sparkles size={28} className="text-primary" />
      </div>
      <h3 className="text-base font-semibold text-text-primary mb-1">
        Aucune alternative
      </h3>
      <p className="text-sm text-text-secondary max-w-[240px]">
        Toutes les structures sont actuellement fermées ou indisponibles.
      </p>
    </div>
  );
}
