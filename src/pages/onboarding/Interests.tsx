import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { ArrowLeft, ArrowRight, Check, Plus } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { INTERESTS } from "@/data/mockData";
import { cn } from "@/lib/utils";

export default function InterestsPage() {
  const navigate = useNavigate();
  const [selectedInterests, setSelectedInterests] = useState<string[]>([]);

  const [showCustomInput, setShowCustomInput] = useState(false);
  const [customInterest, setCustomInterest] = useState("");

  const toggleInterest = (interest: string) => {
    setSelectedInterests((prev) =>
      prev.includes(interest)
        ? prev.filter((i) => i !== interest)
        : prev.length < 10
          ? [...prev, interest]
          : prev
    );
  };

  const addCustomInterest = () => {
    if (customInterest.trim() && !selectedInterests.includes(customInterest.trim())) {
      toggleInterest(customInterest.trim());
      setCustomInterest("");
      setShowCustomInput(false);
    }
  };

  const handleSubmit = () => {
    navigate("/onboarding/availability");
  };

  return (
    <div className="min-h-screen bg-background flex flex-col">
      {/* Header */}
      <div className="flex items-center px-4 py-4">
        <button
          onClick={() => navigate("/onboarding/profile")}
          className="w-10 h-10 rounded-full bg-muted flex items-center justify-center hover:bg-muted/80 transition-colors"
        >
          <ArrowLeft className="w-5 h-5" />
        </button>
        <div className="flex-1 text-center">
          <span className="text-sm text-muted-foreground">Step 3 of 4</span>
        </div>
        <div className="w-10" />
      </div>

      {/* Progress Bar */}
      <div className="px-6 mb-8">
        <div className="h-1 bg-muted rounded-full overflow-hidden">
          <div className="h-full w-3/4 bg-primary rounded-full transition-all duration-500" />
        </div>
      </div>

      {/* Content */}
      <div className="flex-1 px-6 overflow-hidden flex flex-col">
        <h1 className="text-2xl font-bold mb-2">What are you into?</h1>
        <p className="text-muted-foreground mb-2">
          Select up to 10 interests to help us find your people
        </p>
        <p className="text-sm text-primary font-medium mb-6">
          {selectedInterests.length}/10 selected
        </p>

        {/* Interests Grid */}
        <div className="flex-1 overflow-y-auto pb-4 -mx-6 px-6">
          <div className="flex flex-wrap gap-2">
            {INTERESTS.map((interest) => {
              const isSelected = selectedInterests.includes(interest);
              return (
                <button
                  key={interest}
                  onClick={() => toggleInterest(interest)}
                  className={cn(
                    "px-4 py-2.5 rounded-full text-sm font-medium transition-all duration-200",
                    "border-2",
                    isSelected
                      ? "bg-primary text-primary-foreground border-primary"
                      : "bg-background text-foreground border-border hover:border-primary/50"
                  )}
                >
                  {isSelected && <Check className="w-4 h-4 inline mr-1" />}
                  {interest}
                </button>
              );
            })}

            {showCustomInput ? (
              <div className="flex items-center gap-2">
                <Input
                  autoFocus
                  value={customInterest}
                  onChange={(e) => setCustomInterest(e.target.value)}
                  onKeyDown={(e) => {
                    if (e.key === "Enter") addCustomInterest();
                  }}
                  onBlur={() => {
                    if (!customInterest) setShowCustomInput(false);
                  }}
                  placeholder="Type interest..."
                  className="h-10 rounded-full min-w-[150px]"
                />
                <Button
                  size="sm"
                  onClick={addCustomInterest}
                  className="rounded-full w-10 h-10 p-0 flex items-center justify-center bg-primary text-primary-foreground"
                >
                  <Plus className="w-5 h-5" />
                </Button>
              </div>
            ) : (
              <button
                onClick={() => setShowCustomInput(true)}
                className={cn(
                  "px-4 py-2.5 rounded-full text-sm font-medium transition-all duration-200",
                  "border-2 border-dashed bg-background text-foreground border-border hover:border-primary/50 flex items-center"
                )}
              >
                <Plus className="w-4 h-4 mr-1" />
                Other
              </button>
            )}
          </div>
        </div>
      </div>

      {/* Footer */}
      <div className="px-6 py-8 bg-background border-t border-border/50">
        <Button
          onClick={handleSubmit}
          disabled={selectedInterests.length < 3}
          className="w-full h-14 rounded-full text-base font-semibold shadow-soft"
        >
          Continue
          <ArrowRight className="w-5 h-5 ml-2" />
        </Button>
        <p className="text-center text-xs text-muted-foreground mt-4">
          Select at least 3 interests to continue
        </p>
      </div>
    </div>
  );
}
