"use client";

import { useState, useMemo } from "react";
import { MobileLayout } from "@/components/layout/mobile-layout";
import { SearchInput } from "@/components/ui/input";
import { Chip } from "@/components/ui/chip";
import { ToggleGroup } from "@/components/ui/toggle-group";
import { ProfessionalCard } from "@/components/cards/professional-card";
import { AlternativeCard } from "@/components/cards/alternative-card";
import { MOCK_STRUCTURES, FILTER_CATEGORIES } from "@/lib/constants";
import { motion } from "framer-motion";
import { Sparkles } from "lucide-react";

export default function HomePage() {
  const [search, setSearch] = useState("");
  const [selectedCategory, setSelectedCategory] = useState("all");
  const [viewMode, setViewMode] = useState<"map" | "list">("list");

  const filteredStructures = useMemo(() => {
    return MOCK_STRUCTURES.filter((s) => {
      const matchesCategory =
        selectedCategory === "all" || s.category === selectedCategory;
      const matchesSearch =
        search === "" ||
        s.name.toLowerCase().includes(search.toLowerCase()) ||
        s.category.toLowerCase().includes(search.toLowerCase());
      return matchesCategory && matchesSearch;
    });
  }, [search, selectedCategory]);

  const openStructures = filteredStructures.filter((s) => s.isOpen);
  const alternatives = MOCK_STRUCTURES.filter(
    (s) => s.isOpen && s.crowdLevel === "low"
  ).slice(0, 3);

  // Find the highest wait time for comparison
  const maxWait = Math.max(...MOCK_STRUCTURES.filter((s) => s.isOpen).map((s) => s.waitTime));

  return (
    <MobileLayout topBarProps={{ showGreeting: true }}>
      <div className="px-5 pt-4 space-y-6">
        {/* Search */}
        <SearchInput
          value={search}
          onChange={(e) => setSearch(e.target.value)}
        />

        {/* Section title + toggle */}
        <div className="flex items-center justify-between">
          <h2 className="text-lg font-semibold text-text-primary">
            Autour de vous
          </h2>
          <ToggleGroup value={viewMode} onChange={setViewMode} />
        </div>

        {/* Filter chips */}
        <div className="flex gap-2 overflow-x-auto hide-scrollbar -mx-5 px-5 pb-1">
          {FILTER_CATEGORIES.map((cat) => (
            <Chip
              key={cat.key}
              label={cat.label}
              selected={selectedCategory === cat.key}
              onClick={() => setSelectedCategory(cat.key)}
            />
          ))}
        </div>

        {/* Results */}
        {viewMode === "list" ? (
          <motion.div
            className="space-y-3"
            initial="hidden"
            animate="visible"
            variants={{
              visible: { transition: { staggerChildren: 0.05 } },
            }}
          >
            {openStructures.length > 0 ? (
              openStructures.map((structure) => (
                <motion.div
                  key={structure.id}
                  variants={{
                    hidden: { opacity: 0, y: 12 },
                    visible: { opacity: 1, y: 0 },
                  }}
                >
                  <ProfessionalCard structure={structure} />
                </motion.div>
              ))
            ) : (
              <EmptyState />
            )}
          </motion.div>
        ) : (
          <div className="rounded-[var(--radius-card)] overflow-hidden h-[400px] bg-background border border-border-light flex items-center justify-center">
            <div className="text-center text-text-secondary">
              <p className="text-sm">Carte interactive</p>
              <p className="text-xs mt-1">
                Accédez à la{" "}
                <a href="/map" className="text-primary font-medium underline">
                  vue carte complète
                </a>
              </p>
            </div>
          </div>
        )}

        {/* Alternatives section */}
        {alternatives.length > 0 && (
          <div className="space-y-3">
            <div className="flex items-center gap-2">
              <Sparkles size={16} className="text-primary" />
              <h2 className="text-lg font-semibold text-text-primary">
                Alternatives plus rapides
              </h2>
            </div>
            <div className="space-y-2">
              {alternatives.map((s) => (
                <AlternativeCard
                  key={s.id}
                  structure={s}
                  comparedWaitTime={maxWait}
                />
              ))}
            </div>
          </div>
        )}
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
        Aucun résultat
      </h3>
      <p className="text-sm text-text-secondary max-w-[240px]">
        Essayez d&apos;élargir votre recherche ou changez de catégorie.
      </p>
    </div>
  );
}
