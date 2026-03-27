"use client";

import { useState } from "react";
import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { DashboardStatCard } from "@/components/cards/kpi-card";
import { AffluenceHistory } from "@/components/charts/affluence-history";
import { PeakHoursChart } from "@/components/charts/peak-hours-chart";
import { HeatmapPlaceholder } from "@/components/charts/heatmap-placeholder";
import { Chip } from "@/components/ui/chip";
import { MOCK_STRUCTURES, MOCK_HOURLY_DATA, MOCK_ADMIN_STATS } from "@/lib/constants";
import { CATEGORY_LABELS } from "@/lib/constants";
import { cn, getCrowdLabel } from "@/lib/utils";
import {
  LayoutDashboard,
  Activity,
  MapPin,
  Building2,
  Clock,
  AlertTriangle,
  TrendingUp,
  ChevronRight,
  Search,
} from "lucide-react";

const adminPeakHours = [
  { hour: 8, level: 35 },
  { hour: 9, level: 60 },
  { hour: 10, level: 80 },
  { hour: 11, level: 88 },
  { hour: 12, level: 50 },
  { hour: 13, level: 30 },
  { hour: 14, level: 55 },
  { hour: 15, level: 72 },
  { hour: 16, level: 78 },
  { hour: 17, level: 70 },
  { hour: 18, level: 45 },
  { hour: 19, level: 18 },
];

type SortKey = "name" | "crowdLevel" | "waitTime" | "distance";

export default function AdminDashboardPage() {
  const [selectedCategory, setSelectedCategory] = useState("all");
  const [sortBy, setSortBy] = useState<SortKey>("crowdLevel");
  const [searchQuery, setSearchQuery] = useState("");

  const filteredStructures = MOCK_STRUCTURES.filter((s) => {
    const matchCat = selectedCategory === "all" || s.category === selectedCategory;
    const matchSearch =
      searchQuery === "" ||
      s.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
      s.city.toLowerCase().includes(searchQuery.toLowerCase());
    return matchCat && matchSearch;
  }).sort((a, b) => {
    if (sortBy === "name") return a.name.localeCompare(b.name);
    if (sortBy === "waitTime") return b.waitTime - a.waitTime;
    if (sortBy === "distance") return a.distance - b.distance;
    // crowdLevel: high first
    const order = { high: 0, medium: 1, low: 2 };
    return order[a.crowdLevel] - order[b.crowdLevel];
  });

  const stats = MOCK_ADMIN_STATS;

  return (
    <div className="min-h-screen bg-background">
      {/* Header */}
      <header className="sticky top-0 z-40 bg-surface/80 backdrop-blur-xl border-b border-border-light">
        <div className="flex items-center justify-between px-5 py-3 max-w-6xl mx-auto">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-2xl bg-primary/10 flex items-center justify-center">
              <LayoutDashboard size={20} className="text-primary" />
            </div>
            <div>
              <h1 className="text-base font-semibold text-text-primary">
                Dashboard Territorial
              </h1>
              <p className="text-xs text-text-secondary">
                Île-de-France — Vue d&apos;ensemble
              </p>
            </div>
          </div>
          <Button variant="primary" size="sm">
            Exporter
          </Button>
        </div>
      </header>

      <main className="px-5 pt-5 pb-12 max-w-6xl mx-auto space-y-6">
        {/* KPI cards */}
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-3">
          <DashboardStatCard
            label="Saturation moyenne"
            value={`${stats.avgSaturation}%`}
            icon={<Activity size={18} className="text-primary" />}
            trend="up"
            change={3}
          />
          <DashboardStatCard
            label="Zones sous tension"
            value={stats.tensionZones}
            icon={<AlertTriangle size={18} className="text-danger" />}
            trend="up"
            change={1}
          />
          <DashboardStatCard
            label="Structures actives"
            value={stats.activeStructures}
            icon={<Building2 size={18} className="text-primary" />}
            trend="stable"
            change={0}
          />
          <DashboardStatCard
            label="Attente moyenne"
            value={`${stats.avgWaitTime} min`}
            icon={<Clock size={18} className="text-warning" />}
            trend="down"
            change={-5}
          />
        </div>

        {/* Two column layout on desktop */}
        <div className="grid lg:grid-cols-2 gap-5">
          {/* Heatmap */}
          <Card>
            <div className="flex items-center gap-2 mb-4">
              <MapPin size={16} className="text-primary" />
              <h3 className="text-sm font-semibold text-text-primary">
                Carte de tension
              </h3>
            </div>
            <HeatmapPlaceholder />
          </Card>

          {/* Affluence trends */}
          <Card>
            <div className="flex items-center gap-2 mb-4">
              <TrendingUp size={16} className="text-primary" />
              <h3 className="text-sm font-semibold text-text-primary">
                Tendance d&apos;affluence
              </h3>
            </div>
            <AffluenceHistory data={MOCK_HOURLY_DATA} />
          </Card>
        </div>

        {/* Peak hours global */}
        <Card>
          <h3 className="text-sm font-semibold text-text-primary mb-3">
            Pics horaires — Moyenne territoriale
          </h3>
          <PeakHoursChart data={adminPeakHours} />
        </Card>

        {/* Structures table */}
        <Card className="overflow-hidden">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 mb-4">
            <h3 className="text-sm font-semibold text-text-primary">
              Structures ({filteredStructures.length})
            </h3>
            <div className="relative">
              <Search
                size={15}
                className="absolute left-3 top-1/2 -translate-y-1/2 text-text-tertiary"
              />
              <input
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="Rechercher..."
                className="h-9 pl-9 pr-3 text-sm bg-background border border-border rounded-xl outline-none focus:border-primary focus:ring-2 focus:ring-primary/10 transition-all w-full sm:w-56"
              />
            </div>
          </div>

          {/* Category filters */}
          <div className="flex gap-2 overflow-x-auto hide-scrollbar mb-4 pb-1">
            <Chip
              label="Tous"
              selected={selectedCategory === "all"}
              onClick={() => setSelectedCategory("all")}
            />
            {Object.entries(CATEGORY_LABELS).map(([key, label]) => (
              <Chip
                key={key}
                label={label}
                selected={selectedCategory === key}
                onClick={() => setSelectedCategory(key)}
              />
            ))}
          </div>

          {/* Sort options */}
          <div className="flex gap-2 mb-4">
            {([
              { key: "crowdLevel", label: "Affluence" },
              { key: "waitTime", label: "Attente" },
              { key: "name", label: "Nom" },
            ] as { key: SortKey; label: string }[]).map((opt) => (
              <button
                key={opt.key}
                onClick={() => setSortBy(opt.key)}
                className={cn(
                  "text-xs px-3 py-1.5 rounded-lg transition-colors cursor-pointer",
                  sortBy === opt.key
                    ? "bg-primary/10 text-primary font-semibold"
                    : "text-text-secondary hover:bg-background"
                )}
              >
                {opt.label}
              </button>
            ))}
          </div>

          {/* Table */}
          <div className="overflow-x-auto -mx-5">
            <table className="w-full text-left">
              <thead>
                <tr className="border-b border-border-light">
                  <th className="text-xs font-medium text-text-secondary px-5 py-2.5">
                    Nom
                  </th>
                  <th className="text-xs font-medium text-text-secondary px-3 py-2.5 hidden sm:table-cell">
                    Catégorie
                  </th>
                  <th className="text-xs font-medium text-text-secondary px-3 py-2.5">
                    Affluence
                  </th>
                  <th className="text-xs font-medium text-text-secondary px-3 py-2.5">
                    Attente
                  </th>
                  <th className="text-xs font-medium text-text-secondary px-3 py-2.5 hidden sm:table-cell">
                    Statut
                  </th>
                  <th className="text-xs font-medium text-text-secondary px-5 py-2.5" />
                </tr>
              </thead>
              <tbody>
                {filteredStructures.map((s) => (
                  <tr
                    key={s.id}
                    className="border-b border-border-light last:border-0 hover:bg-background/50 transition-colors"
                  >
                    <td className="px-5 py-3">
                      <p className="text-sm font-medium text-text-primary">
                        {s.name}
                      </p>
                      <p className="text-xs text-text-secondary sm:hidden">
                        {CATEGORY_LABELS[s.category]}
                      </p>
                    </td>
                    <td className="px-3 py-3 hidden sm:table-cell">
                      <span className="text-xs text-text-secondary">
                        {CATEGORY_LABELS[s.category]}
                      </span>
                    </td>
                    <td className="px-3 py-3">
                      <span
                        className={cn(
                          "inline-flex items-center gap-1 text-xs font-semibold px-2 py-0.5 rounded-full",
                          s.crowdLevel === "low" && "bg-success-light text-success",
                          s.crowdLevel === "medium" && "bg-warning-light text-warning",
                          s.crowdLevel === "high" && "bg-danger-light text-danger"
                        )}
                      >
                        <span
                          className={cn(
                            "w-1.5 h-1.5 rounded-full",
                            s.crowdLevel === "low" && "bg-success",
                            s.crowdLevel === "medium" && "bg-warning",
                            s.crowdLevel === "high" && "bg-danger"
                          )}
                        />
                        {getCrowdLabel(s.crowdLevel)}
                      </span>
                    </td>
                    <td className="px-3 py-3">
                      <span className="text-sm text-text-primary">
                        {s.waitTime} min
                      </span>
                    </td>
                    <td className="px-3 py-3 hidden sm:table-cell">
                      <span
                        className={cn(
                          "text-xs font-medium",
                          s.isOpen ? "text-success" : "text-text-tertiary"
                        )}
                      >
                        {s.isOpen ? "Ouvert" : "Fermé"}
                      </span>
                    </td>
                    <td className="px-5 py-3">
                      <ChevronRight size={16} className="text-text-tertiary" />
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </Card>
      </main>
    </div>
  );
}
