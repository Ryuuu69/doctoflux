"use client";

import { use } from "react";
import { MobileLayout } from "@/components/layout/mobile-layout";
import { CrowdBadge, StatusBadge, DutyBadge } from "@/components/ui/badge";
import { CircularGauge, Gauge } from "@/components/ui/gauge";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { Chip } from "@/components/ui/chip";
import { PeakHoursChart } from "@/components/charts/peak-hours-chart";
import { formatDistance, formatWaitTime } from "@/lib/utils";
import { MOCK_STRUCTURES, CATEGORY_LABELS } from "@/lib/constants";
import {
  ArrowLeft,
  MapPin,
  Clock,
  Phone,
  Navigation,
  ArrowLeftRight,
  Calendar,
  Shield,
  Pill,
} from "lucide-react";
import Link from "next/link";
import { motion } from "framer-motion";

export default function StructureDetailPage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = use(params);
  const structure = MOCK_STRUCTURES.find((s) => s.id === id);

  if (!structure) {
    return (
      <MobileLayout topBarProps={{ title: "Structure" }}>
        <div className="flex flex-col items-center justify-center py-24 text-center px-5">
          <div className="w-16 h-16 rounded-full bg-background flex items-center justify-center mb-4">
            <MapPin size={28} className="text-text-tertiary" />
          </div>
          <h3 className="text-base font-semibold text-text-primary mb-1">
            Structure introuvable
          </h3>
          <p className="text-sm text-text-secondary mb-6">
            Cette structure n&apos;existe pas ou a été supprimée.
          </p>
          <Link href="/home">
            <Button variant="primary">Retour à l&apos;accueil</Button>
          </Link>
        </div>
      </MobileLayout>
    );
  }

  return (
    <MobileLayout hideTopBar>
      {/* Custom header */}
      <div className="sticky top-0 z-40 bg-surface/80 backdrop-blur-xl border-b border-border-light">
        <div className="flex items-center gap-3 px-5 py-3 max-w-2xl mx-auto">
          <Link
            href="/home"
            className="p-2 -ml-2 rounded-full hover:bg-background transition-colors"
          >
            <ArrowLeft size={20} className="text-text-primary" />
          </Link>
          <div className="flex-1 min-w-0">
            <h1 className="text-base font-semibold text-text-primary truncate">
              {structure.name}
            </h1>
            <p className="text-xs text-text-secondary">
              {CATEGORY_LABELS[structure.category]}
            </p>
          </div>
          <StatusBadge isOpen={structure.isOpen} />
          {structure.isOnDuty && <DutyBadge />}
        </div>
      </div>

      <motion.div
        className="px-5 pt-5 space-y-5 pb-8"
        initial={{ opacity: 0, y: 10 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.3 }}
      >
        {/* Main affluence section */}
        <Card className="flex flex-col items-center py-6">
          <CircularGauge
            level={structure.crowdLevel}
            occupancyRate={structure.occupancyRate}
          />
          <div className="flex items-center gap-2 mt-4">
            <CrowdBadge level={structure.crowdLevel} />
          </div>
          <div className="flex items-center gap-1.5 mt-3 text-text-secondary">
            <Clock size={15} />
            <span className="text-sm">
              Temps d&apos;attente estimé :{" "}
              <strong className="text-text-primary">
                ~{formatWaitTime(structure.waitTime)}
              </strong>
            </span>
          </div>
        </Card>

        {/* Info section */}
        <Card className="space-y-3">
          <h3 className="text-sm font-semibold text-text-primary">
            Informations
          </h3>
          <div className="space-y-2.5">
            <div className="flex items-start gap-3 text-sm">
              <MapPin size={16} className="text-text-tertiary mt-0.5 shrink-0" />
              <div>
                <p className="text-text-primary">{structure.address}</p>
                <p className="text-text-secondary text-xs">{structure.city} — {formatDistance(structure.distance)}</p>
              </div>
            </div>
            <div className="flex items-center gap-3 text-sm">
              <Clock size={16} className="text-text-tertiary shrink-0" />
              <p className="text-text-primary">{structure.openingHours}</p>
            </div>
            <div className="flex items-center gap-3 text-sm">
              <Phone size={16} className="text-text-tertiary shrink-0" />
              <p className="text-text-primary">{structure.phone}</p>
            </div>
          </div>
        </Card>

        {/* Affluence gauge */}
        <Card>
          <h3 className="text-sm font-semibold text-text-primary mb-3">
            Niveau d&apos;affluence
          </h3>
          <Gauge
            level={structure.crowdLevel}
            occupancyRate={structure.occupancyRate}
            size="lg"
          />
        </Card>

        {/* Peak hours */}
        <Card>
          <h3 className="text-sm font-semibold text-text-primary mb-3">
            Heures de pointe
          </h3>
          <PeakHoursChart data={structure.peakHours} />
        </Card>

        {/* Best slots */}
        <Card>
          <div className="flex items-center gap-2 mb-3">
            <Calendar size={16} className="text-primary" />
            <h3 className="text-sm font-semibold text-text-primary">
              Meilleurs créneaux
            </h3>
          </div>
          <div className="flex gap-2 flex-wrap">
            {structure.bestSlots.map((slot) => (
              <Chip key={slot} label={slot} className="bg-success-light text-success border-0 cursor-default" />
            ))}
          </div>
          <p className="text-xs text-text-tertiary mt-2">
            Moments généralement les plus calmes
          </p>
        </Card>

        {/* Pharmacy-specific section */}
        {structure.isPharmacy && (
          <>
            <Card>
              <div className="flex items-center gap-2 mb-3">
                <Pill size={16} className="text-primary" />
                <h3 className="text-sm font-semibold text-text-primary">
                  Services disponibles
                </h3>
              </div>
              <div className="flex gap-2 flex-wrap">
                {structure.services?.map((service) => (
                  <Chip
                    key={service}
                    label={service}
                    className="bg-primary/8 text-primary border-0 cursor-default"
                  />
                ))}
              </div>
            </Card>

            {structure.isOnDuty && (
              <Card className="border-secondary/20 bg-secondary/5">
                <div className="flex items-center gap-2">
                  <Shield size={16} className="text-secondary" />
                  <h3 className="text-sm font-semibold text-secondary">
                    Pharmacie de garde
                  </h3>
                </div>
                <p className="text-xs text-text-secondary mt-1">
                  Cette pharmacie est actuellement de garde et assure un service continu.
                </p>
              </Card>
            )}
          </>
        )}

        {/* CTA buttons */}
        <div className="flex gap-2.5">
          <a href={`tel:${structure.phone.replace(/\s/g, "")}`} className="flex-1">
            <Button variant="outline" size="lg" className="w-full">
              <Phone size={17} />
              Appeler
            </Button>
          </a>
          <Button variant="outline" size="lg" className="flex-1">
            <Navigation size={17} />
            Itinéraire
          </Button>
        </div>

        <Link href="/alternatives" className="block">
          <Button variant="primary" size="lg" className="w-full">
            <ArrowLeftRight size={17} />
            Voir les alternatives
          </Button>
        </Link>
      </motion.div>
    </MobileLayout>
  );
}
