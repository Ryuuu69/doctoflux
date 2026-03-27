"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Button } from "@/components/ui/button";
import { MapPin, Activity, Clock, ArrowRight, ChevronRight } from "lucide-react";
import Link from "next/link";

const STEPS = [
  {
    title: "Trouvez un professionnel proche",
    description:
      "Localisez en un instant les cabinets médicaux et pharmacies autour de vous, où que vous soyez.",
    icon: MapPin,
    gradient: "from-primary/20 to-primary/5",
    decorColor: "bg-primary",
  },
  {
    title: "Voyez l'affluence en temps réel",
    description:
      "Consultez le niveau d'affluence et le temps d'attente estimé avant de vous déplacer.",
    icon: Activity,
    gradient: "from-success/20 to-success/5",
    decorColor: "bg-success",
  },
  {
    title: "Évitez l'attente inutile",
    description:
      "Comparez les alternatives proches et choisissez le créneau le plus rapide. Gagnez du temps, simplement.",
    icon: Clock,
    gradient: "from-secondary/20 to-secondary/5",
    decorColor: "bg-secondary",
  },
];

export default function OnboardingPage() {
  const [step, setStep] = useState(0);

  const handleNext = () => {
    if (step < STEPS.length - 1) {
      setStep(step + 1);
    }
  };

  return (
    <div className="min-h-screen bg-surface flex flex-col">
      {/* Skip button */}
      <div className="flex justify-end p-5">
        {step < STEPS.length - 1 && (
          <Link href="/home">
            <button className="text-sm font-medium text-text-secondary hover:text-text-primary transition-colors cursor-pointer">
              Passer
            </button>
          </Link>
        )}
      </div>

      {/* Content */}
      <div className="flex-1 flex flex-col items-center justify-center px-8 max-w-md mx-auto">
        <AnimatePresence mode="wait">
          <motion.div
            key={step}
            initial={{ opacity: 0, x: 40 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: -40 }}
            transition={{ duration: 0.3, ease: "easeOut" }}
            className="flex flex-col items-center text-center"
          >
            {/* Illustration */}
            <div
              className={`w-48 h-48 rounded-[40px] bg-gradient-to-br ${STEPS[step].gradient} flex items-center justify-center mb-10`}
            >
              <div className="relative">
                {/* Decorative circles */}
                <div className={`absolute -top-4 -right-4 w-8 h-8 rounded-full ${STEPS[step].decorColor} opacity-20`} />
                <div className={`absolute -bottom-3 -left-3 w-6 h-6 rounded-full ${STEPS[step].decorColor} opacity-15`} />
                <div className={`absolute top-1/2 -left-6 w-4 h-4 rounded-full ${STEPS[step].decorColor} opacity-10`} />
                {(() => {
                  const Icon = STEPS[step].icon;
                  return <Icon size={64} className="text-primary" strokeWidth={1.5} />;
                })()}
              </div>
            </div>

            {/* Text */}
            <h1 className="text-2xl font-bold text-text-primary mb-3">
              {STEPS[step].title}
            </h1>
            <p className="text-base text-text-secondary leading-relaxed">
              {STEPS[step].description}
            </p>
          </motion.div>
        </AnimatePresence>
      </div>

      {/* Bottom section */}
      <div className="px-8 pb-12 max-w-md mx-auto w-full">
        {/* Progress dots */}
        <div className="flex items-center justify-center gap-2 mb-8">
          {STEPS.map((_, i) => (
            <motion.div
              key={i}
              className={`h-2 rounded-full transition-colors duration-300 ${
                i === step ? "bg-primary w-8" : "bg-border w-2"
              }`}
              layout
            />
          ))}
        </div>

        {/* CTA */}
        {step < STEPS.length - 1 ? (
          <Button size="xl" className="w-full" onClick={handleNext}>
            Continuer
            <ArrowRight size={18} />
          </Button>
        ) : (
          <Link href="/home" className="block">
            <Button size="xl" className="w-full">
              Commencer
              <ChevronRight size={18} />
            </Button>
          </Link>
        )}
      </div>
    </div>
  );
}
