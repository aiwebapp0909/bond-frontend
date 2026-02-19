import { useState } from "react";
import { Home, Mic, MapPin, Search, User, MessageSquare, Star } from "lucide-react";
import { useLocation, useNavigate } from "react-router-dom";
import { cn } from "@/lib/utils";
import { BondCompanion } from "@/components/features/BondCompanion";

interface NavItem {
  icon: React.ElementType;
  label: string;
  path?: string;
  action?: "companion" | "northstar";
  isCenter?: boolean;
}

const navItems: NavItem[] = [
  { icon: Home, label: "Feed", path: "/feed" },
  { icon: Mic, label: "Companion", action: "companion" },
  { icon: MapPin, label: "Discover", path: "/discover", isCenter: true },
  { icon: MessageSquare, label: "Messages", path: "/messages" },
  { icon: Star, label: "Northstar", action: "northstar" },
];

export function BottomNav() {
  const location = useLocation();
  const navigate = useNavigate();
  const [isCompanionOpen, setIsCompanionOpen] = useState(false);

  const handleNavClick = (item: NavItem) => {
    if (item.action === "companion") {
      setIsCompanionOpen(true);
    } else if (item.action === "northstar") {
      navigate("/northstar");
    } else if (item.path) {
      navigate(item.path);
    }
  };

  return (
    <>
      <nav className="fixed bottom-0 left-0 right-0 z-40 bg-card/95 backdrop-blur-lg border-t border-border/50 safe-area-pb">
        <div className="flex items-center justify-around h-16 max-w-lg mx-auto px-2">
          {navItems.map((item) => {
            const isActive = item.path ? location.pathname === item.path : false;
            const Icon = item.icon;

            if (item.isCenter) {
              return (
                <button
                  key={item.label}
                  onClick={() => handleNavClick(item)}
                  className={cn(
                    "relative -mt-6 flex items-center justify-center",
                    "w-14 h-14 rounded-full",
                    "bg-primary text-primary-foreground",
                    "shadow-elevated transition-all duration-200",
                    "hover:scale-105 active:scale-95"
                  )}
                >
                  <Icon className="w-6 h-6" />
                  {isActive && (
                    <span className="absolute -bottom-1 w-1.5 h-1.5 rounded-full bg-primary-foreground" />
                  )}
                </button>
              );
            }

            // Special styling for Companion (voice) icon
            if (item.action === "companion") {
              return (
                <button
                  key={item.label}
                  onClick={() => handleNavClick(item)}
                  className="flex flex-col items-center justify-center gap-1 py-2 px-4 transition-colors text-primary hover:text-primary/80"
                >
                  <div className="relative">
                    <Icon className="w-5 h-5" />
                    <span className="absolute -top-1 -right-1 w-2 h-2 rounded-full bg-primary animate-pulse" />
                  </div>
                  <span className="text-[10px] font-medium">{item.label}</span>
                </button>
              );
            }

            // Special styling for Northstar icon
            if (item.action === "northstar") {
              return (
                <button
                  key={item.label}
                  onClick={() => handleNavClick(item)}
                  className="flex flex-col items-center justify-center gap-1 py-2 px-4 transition-colors text-amber-500 hover:text-amber-400"
                >
                  <Icon className="w-5 h-5" />
                  <span className="text-[10px] font-medium">{item.label}</span>
                </button>
              );
            }

            return (
              <button
                key={item.label}
                onClick={() => handleNavClick(item)}
                className={cn(
                  "flex flex-col items-center justify-center gap-1 py-2 px-4",
                  "transition-colors duration-200",
                  isActive
                    ? "text-primary"
                    : "text-muted-foreground hover:text-foreground"
                )}
              >
                <Icon className={cn("w-5 h-5", isActive && "animate-scale-in")} />
                <span className="text-[10px] font-medium">{item.label}</span>
              </button>
            );
          })}
        </div>
      </nav>

      {/* Bond Companion Sheet */}
      <BondCompanion
        isOpen={isCompanionOpen}
        onClose={() => setIsCompanionOpen(false)}
      />

      {/* Northstar is now accessible inside Bond Companion */}
    </>
  );
}
