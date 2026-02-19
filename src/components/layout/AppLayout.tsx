import { ReactNode } from "react";
import { BottomNav } from "./BottomNav";
import { AIWingman } from "@/components/features/AIWingman";

interface AppLayoutProps {
  children: ReactNode;
  showNav?: boolean;
  showWingman?: boolean;
}

export function AppLayout({ children, showNav = true, showWingman = true }: AppLayoutProps) {
  return (
    <div className="min-h-screen bg-background">
      <main className={showNav ? "pb-20" : ""}>
        {children}
      </main>
      {showNav && <BottomNav />}
      {showWingman && <AIWingman />}
    </div>
  );
}
