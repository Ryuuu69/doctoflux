"use client";

import { TopBar } from "./top-bar";
import { BottomNav } from "./bottom-nav";
import { DesktopNav } from "./desktop-nav";

interface MobileLayoutProps {
  children: React.ReactNode;
  topBarProps?: React.ComponentProps<typeof TopBar>;
  hideTopBar?: boolean;
  hideBottomNav?: boolean;
}

export function MobileLayout({
  children,
  topBarProps,
  hideTopBar = false,
  hideBottomNav = false,
}: MobileLayoutProps) {
  return (
    <div className="min-h-screen bg-background">
      <DesktopNav />
      <div className="lg:pl-60">
        {!hideTopBar && <TopBar {...topBarProps} />}
        <main className="pb-24 lg:pb-8 max-w-2xl mx-auto">{children}</main>
      </div>
      {!hideBottomNav && <BottomNav />}
    </div>
  );
}
