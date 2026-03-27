"use client";

import { motion } from "framer-motion";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import {
  User,
  Stethoscope,
  Building2,
  ArrowRight,
  Activity,
} from "lucide-react";
import Link from "next/link";

const ACCESS_TYPES = [
  {
    title: "Patient",
    description:
      "Consultez l'affluence des cabinets et pharmacies autour de vous. Trouvez un professionnel disponible rapidement.",
    icon: User,
    href: "/home",
    color: "text-primary",
    bgColor: "bg-primary/8",
    borderColor: "border-primary/20",
    hoverBorder: "hover:border-primary/40",
  },
  {
    title: "Professionnel de santé",
    description:
      "Gérez l'affluence de votre cabinet ou officine. Mettez à jour vos temps d'attente en temps réel.",
    icon: Stethoscope,
    href: "/portal/professional",
    color: "text-secondary",
    bgColor: "bg-secondary/8",
    borderColor: "border-secondary/20",
    hoverBorder: "hover:border-secondary/40",
  },
  {
    title: "ARS & Gouvernement",
    description:
      "Pilotez l'offre de soins sur votre territoire. Visualisez les zones sous tension et les tendances d'affluence.",
    icon: Building2,
    href: "/dashboard/admin",
    color: "text-warning",
    bgColor: "bg-warning/8",
    borderColor: "border-warning/20",
    hoverBorder: "hover:border-warning/40",
  },
];

export default function PortalPage() {
  return (
    <div className="min-h-screen bg-background flex flex-col">
      {/* Header */}
      <header className="py-8 px-5 text-center">
        <div className="flex items-center justify-center gap-2.5 mb-4">
          <div className="w-12 h-12 rounded-2xl bg-primary/10 flex items-center justify-center">
            <Activity size={26} className="text-primary" />
          </div>
        </div>
        <h1 className="text-2xl font-bold text-text-primary">Doctoflux</h1>
        <p className="text-sm text-text-secondary mt-1.5 max-w-xs mx-auto">
          Affluence en temps réel des structures de santé
        </p>
      </header>

      {/* Access cards */}
      <main className="flex-1 flex flex-col items-center justify-center px-5 pb-12 max-w-lg mx-auto w-full">
        <h2 className="text-lg font-semibold text-text-primary mb-5 self-start">
          Choisissez votre accès
        </h2>

        <motion.div
          className="space-y-4 w-full"
          initial="hidden"
          animate="visible"
          variants={{
            visible: { transition: { staggerChildren: 0.08 } },
          }}
        >
          {ACCESS_TYPES.map((access) => {
            const Icon = access.icon;
            return (
              <motion.div
                key={access.title}
                variants={{
                  hidden: { opacity: 0, y: 16 },
                  visible: { opacity: 1, y: 0 },
                }}
              >
                <Link href={access.href} className="block">
                  <Card
                    hover
                    className={`border-2 ${access.borderColor} ${access.hoverBorder} transition-all`}
                  >
                    <div className="flex items-start gap-4">
                      <div
                        className={`w-12 h-12 rounded-2xl ${access.bgColor} flex items-center justify-center shrink-0`}
                      >
                        <Icon size={24} className={access.color} />
                      </div>
                      <div className="flex-1 min-w-0">
                        <h3 className="text-base font-semibold text-text-primary">
                          {access.title}
                        </h3>
                        <p className="text-sm text-text-secondary mt-1 leading-relaxed">
                          {access.description}
                        </p>
                        <div className="mt-3">
                          <Button variant="ghost" size="sm" className={access.color}>
                            Accéder
                            <ArrowRight size={16} />
                          </Button>
                        </div>
                      </div>
                    </div>
                  </Card>
                </Link>
              </motion.div>
            );
          })}
        </motion.div>
      </main>
    </div>
  );
}
