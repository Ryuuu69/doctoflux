"use client";

import { useState } from "react";
import { MapView } from "@/components/map/map-view";
import { MapBottomSheet } from "@/components/map/map-bottom-sheet";
import { SearchInput } from "@/components/ui/input";
import { Chip } from "@/components/ui/chip";
import { BottomNav } from "@/components/layout/bottom-nav";
import { MOCK_STRUCTURES, FILTER_CATEGORIES } from "@/lib/constants";
import type { Structure } from "@/lib/types";
import { List } from "lucide-react";
import Link from "next/link";

export default function MapPage() {
  const [selectedStructure, setSelectedStructure] = useState<Structure | null>(null);
  const [sheetOpen, setSheetOpen] = useState(false);
  const [selectedCategory, setSelectedCategory] = useState("all");

  const filteredStructures = MOCK_STRUCTURES.filter(
    (s) => selectedCategory === "all" || s.category === selectedCategory
  );

  const handlePinClick = (structure: Structure) => {
    setSelectedStructure(structure);
    setSheetOpen(true);
  };

  return (
    <div className="h-screen relative">
      {/* Map */}
      <MapView
        structures={filteredStructures}
        onPinClick={handlePinClick}
        selectedId={selectedStructure?.id}
        className="absolute inset-0"
      />

      {/* Floating search bar */}
      <div className="absolute top-4 left-4 right-4 z-20">
        <SearchInput className="shadow-elevated" />
      </div>

      {/* Floating filter chips */}
      <div className="absolute top-[72px] left-0 right-0 z-20 px-4">
        <div className="flex gap-2 overflow-x-auto hide-scrollbar pb-1">
          {FILTER_CATEGORIES.map((cat) => (
            <Chip
              key={cat.key}
              label={cat.label}
              selected={selectedCategory === cat.key}
              onClick={() => setSelectedCategory(cat.key)}
              className="shadow-soft bg-surface/95 backdrop-blur-sm"
            />
          ))}
        </div>
      </div>

      {/* List button */}
      <Link
        href="/home"
        className="absolute bottom-28 right-4 z-20 w-12 h-12 bg-surface rounded-full shadow-elevated flex items-center justify-center hover:scale-105 transition-transform"
      >
        <List size={20} className="text-text-primary" />
      </Link>

      {/* Bottom sheet */}
      <MapBottomSheet
        structure={selectedStructure}
        open={sheetOpen}
        onClose={() => setSheetOpen(false)}
      />

      {/* Bottom nav */}
      <BottomNav />
    </div>
  );
}
