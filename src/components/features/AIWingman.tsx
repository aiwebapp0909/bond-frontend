import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { Sparkles, X } from "lucide-react";
import { cn } from "@/lib/utils";
import { mockWingmanNudges } from "@/data/mockData";
import { Wingman } from "@/components/features/Wingman";

export function AIWingman() {
  const navigate = useNavigate();
  const [isOpen, setIsOpen] = useState(false);
  const [dismissed, setDismissed] = useState(false);

  if (dismissed) return null;

  return (
    <>
      {/* Floating Action Button */}
      <button
        onClick={() => setIsOpen(!isOpen)}
        className={cn(
          "fixed bottom-24 right-4 z-50",
          "w-14 h-14 rounded-full",
          "bg-primary text-primary-foreground",
          "flex items-center justify-center",
          "shadow-elevated transition-all duration-300",
          "hover:scale-105 active:scale-95",
          isOpen && "rotate-45"
        )}
      >
        {isOpen ? (
          <X className="w-6 h-6" />
        ) : (
          <Sparkles className="w-6 h-6 animate-pulse-soft" />
        )}
      </button>

      {/* Notification Badge */}
      {!isOpen && (
        <span className="fixed bottom-[7.5rem] right-3 z-50 w-5 h-5 rounded-full bg-bond-success text-white text-xs flex items-center justify-center font-bold animate-bounce-soft">
          {mockWingmanNudges.length}
        </span>
      )}

      {/* Expanded Panel - using the new Wingman component */}
      {isOpen && (
        <div className="fixed bottom-40 right-4 z-50 animate-in slide-in-from-bottom-10 fade-in duration-300">
          <Wingman
            onClose={() => setIsOpen(false)}
            onAction={(action, nudge) => {
              if (nudge?.targetUser) {
                navigate(`/chat/${nudge.targetUser.id}`, {
                  state: {
                    user: nudge.targetUser,
                    initialMessage: "Hi"
                  }
                });
                setIsOpen(false);
              } else {
                console.log("Action triggered:", action);
              }
            }}
          />
        </div>
      )}
    </>
  );
}
