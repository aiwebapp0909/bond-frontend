import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { ArrowLeft, Check, PartyPopper } from "lucide-react";
import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";

const DAYS = [
  { id: "mon", label: "Mon", full: "Monday" },
  { id: "tue", label: "Tue", full: "Tuesday" },
  { id: "wed", label: "Wed", full: "Wednesday" },
  { id: "thu", label: "Thu", full: "Thursday" },
  { id: "fri", label: "Fri", full: "Friday" },
  { id: "sat", label: "Sat", full: "Saturday" },
  { id: "sun", label: "Sun", full: "Sunday" },
];

const TIME_SLOTS = [
  { id: "morning", label: "Morning", time: "6am - 12pm", emoji: "🌅" },
  { id: "afternoon", label: "Afternoon", time: "12pm - 5pm", emoji: "☀️" },
  { id: "evening", label: "Evening", time: "5pm - 9pm", emoji: "🌆" },
  { id: "night", label: "Night", time: "9pm - late", emoji: "🌙" },
];

export default function AvailabilityPage() {
  const navigate = useNavigate();
  const [selectedDays, setSelectedDays] = useState<string[]>([]);
  const [selectedTimes, setSelectedTimes] = useState<string[]>([]);

  const toggleDay = (day: string) => {
    setSelectedDays((prev) =>
      prev.includes(day) ? prev.filter((d) => d !== day) : [...prev, day]
    );
  };

  const toggleTime = (time: string) => {
    setSelectedTimes((prev) =>
      prev.includes(time) ? prev.filter((t) => t !== time) : [...prev, time]
    );
  };

  const handleSubmit = async () => {
    try {
      const storedData = localStorage.getItem("onboarding_data");
      if (!storedData) {
        navigate("/onboarding/register");
        return;
      }

      const onboardingData = JSON.parse(storedData);

      // 1. Try to register the user
      let regRes = await fetch(`${import.meta.env.VITE_API_URL || "https://bond-backend-1tl6.onrender.com"}/auth/register`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          email: onboardingData.email,
          password: onboardingData.password,
          intent: onboardingData.intent || "seeking_commitment",
          relationship_status: onboardingData.isExclusive ? "exclusive" : "single"
        })
      });

      // If user already exists (409), proceed to login
      if (regRes.status === 409) {
        // User already registered, just log them in
        regRes = null; // Clear it
      } else if (!regRes.ok) {
        const error = await regRes.json();
        alert(error.error || "Registration failed");
        return;
      }

      // 2. Log them in automatically
      const loginRes = await fetch(`${import.meta.env.VITE_API_URL || "https://bond-backend-1tl6.onrender.com"}/auth/login`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          email: onboardingData.email,
          password: onboardingData.password
        })
      });

      if (loginRes.ok) {
        const loginData = await loginRes.json();
        localStorage.setItem("token", loginData.token);
        // Clear onboarding data
        localStorage.removeItem("onboarding_data");
        navigate("/feed");
      } else {
        navigate("/onboarding/login");
      }
    } catch (err) {
      console.error("Final onboarding error:", err);
      navigate("/feed"); // Fallback for demo
    }
  };

  return (
    <div className="min-h-screen bg-background flex flex-col">
      {/* Header */}
      <div className="flex items-center px-4 py-4">
        <button
          onClick={() => navigate("/onboarding/interests")}
          className="w-10 h-10 rounded-full bg-muted flex items-center justify-center hover:bg-muted/80 transition-colors"
        >
          <ArrowLeft className="w-5 h-5" />
        </button>
        <div className="flex-1 text-center">
          <span className="text-sm text-muted-foreground">Step 4 of 4</span>
        </div>
        <div className="w-10" />
      </div>

      {/* Progress Bar */}
      <div className="px-6 mb-8">
        <div className="h-1 bg-muted rounded-full overflow-hidden">
          <div className="h-full w-full bg-primary rounded-full transition-all duration-500" />
        </div>
      </div>

      {/* Content */}
      <div className="flex-1 px-6">
        <h1 className="text-2xl font-bold mb-2">When are you free?</h1>
        <p className="text-muted-foreground mb-8">
          Help us find the perfect moments for you to bond
        </p>

        {/* Days */}
        <div className="mb-8">
          <h3 className="text-sm font-medium text-muted-foreground mb-3">
            PREFERRED DAYS
          </h3>
          <div className="flex gap-2 overflow-x-auto pb-2 -mx-6 px-6">
            {DAYS.map((day) => {
              const isSelected = selectedDays.includes(day.id);
              return (
                <button
                  key={day.id}
                  onClick={() => toggleDay(day.id)}
                  className={cn(
                    "flex flex-col items-center justify-center",
                    "w-14 h-16 rounded-2xl shrink-0",
                    "transition-all duration-200",
                    isSelected
                      ? "bg-primary text-primary-foreground"
                      : "bg-muted/50 text-foreground hover:bg-muted"
                  )}
                >
                  <span className="text-sm font-medium">{day.label}</span>
                  {isSelected && <Check className="w-4 h-4 mt-1" />}
                </button>
              );
            })}
          </div>
        </div>

        {/* Time Slots */}
        <div>
          <h3 className="text-sm font-medium text-muted-foreground mb-3">
            PREFERRED TIMES
          </h3>
          <div className="grid grid-cols-2 gap-3">
            {TIME_SLOTS.map((slot) => {
              const isSelected = selectedTimes.includes(slot.id);
              return (
                <button
                  key={slot.id}
                  onClick={() => toggleTime(slot.id)}
                  className={cn(
                    "flex items-center gap-3 p-4 rounded-2xl",
                    "transition-all duration-200",
                    isSelected
                      ? "bg-primary text-primary-foreground"
                      : "bg-muted/50 text-foreground hover:bg-muted"
                  )}
                >
                  <span className="text-2xl">{slot.emoji}</span>
                  <div className="text-left">
                    <p className="font-medium text-sm">{slot.label}</p>
                    <p
                      className={cn(
                        "text-xs",
                        isSelected
                          ? "text-primary-foreground/80"
                          : "text-muted-foreground"
                      )}
                    >
                      {slot.time}
                    </p>
                  </div>
                </button>
              );
            })}
          </div>
        </div>
      </div>

      {/* Footer */}
      <div className="px-6 py-8 bg-background border-t border-border/50">
        <Button
          onClick={handleSubmit}
          className="w-full h-14 rounded-full text-base font-semibold shadow-soft"
        >
          <PartyPopper className="w-5 h-5 mr-2" />
          Start Bonding!
        </Button>
        <button
          onClick={handleSubmit}
          className="w-full text-center text-sm text-muted-foreground hover:text-foreground transition-colors mt-4"
        >
          I'll set this later
        </button>
      </div>
    </div>
  );
}
