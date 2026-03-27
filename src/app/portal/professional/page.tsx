"use client";

import { motion } from "framer-motion";
import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Stethoscope, Pill, ArrowRight, ArrowLeft } from "lucide-react";
import Link from "next/link";

const PRO_TYPES = [
  {
    title: "Cabinet médical",
    description:
      "Médecin généraliste, spécialiste, kinésithérapeute... Gérez l'affluence de votre cabinet et informez vos patients en temps réel.",
    icon: Stethoscope,
    href: "/dashboard/professional",
    color: "text-primary",
    bgColor: "bg-primary/8",
    borderColor: "border-primary/20",
    hoverBorder: "hover:border-primary/40",
  },
  {
    title: "Pharmacie / Officine",
    description:
      "Gérez la file d'attente, activez vos services (vaccination, tests, garde) et communiquez votre affluence aux patients.",
    icon: Pill,
    href: "/dashboard/pharmacy",
    color: "text-secondary",
    bgColor: "bg-secondary/8",
    borderColor: "border-secondary/20",
    hoverBorder: "hover:border-secondary/40",
  },
];

export default function ProfessionalPortalPage() {
  return (
    <div className="min-h-screen bg-background flex flex-col">
      {/* Header */}
      <header className="px-5 py-5">
        <Link
          href="/portal"
          className="inline-flex items-center gap-1.5 text-sm font-medium text-text-secondary hover:text-text-primary transition-colors"
        >
          <ArrowLeft size={16} />
          Retour au portail
        </Link>
      </header>

      {/* Content */}
      <main className="flex-1 flex flex-col items-center justify-center px-5 pb-12 max-w-lg mx-auto w-full">
        <div className="w-14 h-14 rounded-2xl bg-secondary/10 flex items-center justify-center mb-5">
          <Stethoscope size={28} className="text-secondary" />
        </div>
        <h1 className="text-xl font-bold text-text-primary mb-1 text-center">
          Espace professionnel
        </h1>
        <p className="text-sm text-text-secondary text-center mb-8 max-w-xs">
          Sélectionnez votre type de structure pour accéder à votre tableau de bord.
        </p>

        <motion.div
          className="space-y-4 w-full"
          initial="hidden"
          animate="visible"
          variants={{
            visible: { transition: { staggerChildren: 0.08 } },
          }}
        >
          {PRO_TYPES.map((pro) => {
            const Icon = pro.icon;
            return (
              <motion.div
                key={pro.title}
                variants={{
                  hidden: { opacity: 0, y: 16 },
                  visible: { opacity: 1, y: 0 },
                }}
              >
                <Link href={pro.href} className="block">
                  <Card
                    hover
                    className={`border-2 ${pro.borderColor} ${pro.hoverBorder} transition-all`}
                  >
                    <div className="flex items-start gap-4">
                      <div
                        className={`w-12 h-12 rounded-2xl ${pro.bgColor} flex items-center justify-center shrink-0`}
                      >
                        <Icon size={24} className={pro.color} />
                      </div>
                      <div className="flex-1 min-w-0">
                        <h3 className="text-base font-semibold text-text-primary">
                          {pro.title}
                        </h3>
                        <p className="text-sm text-text-secondary mt-1 leading-relaxed">
                          {pro.description}
                        </p>
                        <div className="mt-3">
                          <Button variant="ghost" size="sm" className={pro.color}>
                            Accéder au dashboard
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
