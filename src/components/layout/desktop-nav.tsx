"use client";

import { cn } from "@/lib/utils";
import { Home, Map, ArrowLeftRight, LogIn, Activity } from "lucide-react";
import Link from "next/link";
import { usePathname } from "next/navigation";

const NAV_ITEMS = [
  { href: "/home", icon: Home, label: "Accueil" },
  { href: "/map", icon: Map, label: "Carte" },
  { href: "/alternatives", icon: ArrowLeftRight, label: "Alternatives" },
  { href: "/portal", icon: LogIn, label: "Portail" },
];

export function DesktopNav() {
  const pathname = usePathname();

  return (
    <aside className="hidden lg:flex fixed left-0 top-0 bottom-0 z-40 w-60 flex-col bg-surface border-r border-border-light">
      {/* Logo / Brand */}
      <div className="flex items-center gap-2.5 px-5 py-5 border-b border-border-light">
        <div className="w-9 h-9 rounded-xl bg-primary/10 flex items-center justify-center">
          <Activity size={20} className="text-primary" />
        </div>
        <span className="text-base font-bold text-text-primary">Doctoflux</span>
      </div>

      {/* Navigation links */}
      <nav className="flex-1 px-3 py-4 space-y-1">
        {NAV_ITEMS.map((item) => {
          const isActive =
            pathname === item.href || pathname.startsWith(item.href + "/");
          const Icon = item.icon;
          return (
            <Link
              key={item.href}
              href={item.href}
              aria-current={isActive ? "page" : undefined}
              className={cn(
                "flex items-center gap-3 px-3 py-2.5 rounded-xl text-sm font-medium transition-colors",
                isActive
                  ? "bg-primary/8 text-primary"
                  : "text-text-secondary hover:text-text-primary hover:bg-background"
              )}
            >
              <Icon size={20} />
              {item.label}
            </Link>
          );
        })}
      </nav>

      {/* Footer */}
      <div className="px-5 py-4 border-t border-border-light">
        <p className="text-xs text-text-tertiary">Affluence en temps réel</p>
      </div>
    </aside>
  );
}
