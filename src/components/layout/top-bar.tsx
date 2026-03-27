"use client";

import { cn } from "@/lib/utils";
import { MapPin, Bell, User } from "lucide-react";
import Link from "next/link";

interface TopBarProps {
  title?: string;
  showGreeting?: boolean;
  userName?: string;
  location?: string;
  className?: string;
}

export function TopBar({
  title,
  showGreeting = false,
  userName = "Rayan",
  location = "Paris 11e",
  className,
}: TopBarProps) {
  return (
    <header
      className={cn(
        "sticky top-0 z-40 bg-surface/80 backdrop-blur-xl border-b border-border-light",
        className
      )}
    >
      <div className="flex items-center justify-between px-5 py-3 max-w-2xl mx-auto">
        <div className="flex-1">
          {showGreeting ? (
            <div>
              <p className="text-sm text-text-secondary">Bonjour, {userName} 👋</p>
              <div className="flex items-center gap-1 mt-0.5">
                <MapPin size={13} className="text-primary" />
                <span className="text-xs font-medium text-text-secondary">
                  {location}
                </span>
              </div>
            </div>
          ) : (
            <h1 className="text-lg font-semibold text-text-primary">{title}</h1>
          )}
        </div>
        <div className="flex items-center gap-2">
          <button className="relative p-2.5 rounded-full hover:bg-background transition-colors cursor-pointer">
            <Bell size={20} className="text-text-secondary" />
            <span className="absolute top-2 right-2 w-2 h-2 bg-danger rounded-full" />
          </button>
          <Link
            href="/portal"
            className="w-9 h-9 rounded-full bg-primary/10 flex items-center justify-center"
          >
            <User size={18} className="text-primary" />
          </Link>
        </div>
      </div>
    </header>
  );
}
