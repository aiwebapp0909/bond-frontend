import { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import { Heart, ArrowRight, Users, MapPin, Sparkles } from "lucide-react";
import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";

// Import feature images
import discoverImage from "@/assets/welcome-discover.jpg";
import connectionImage from "@/assets/welcome-connection.jpg";
import mapImage from "@/assets/welcome-map.jpg";
import aiImage from "@/assets/welcome-ai.jpg";

const features = [
  {
    icon: Users,
    title: "Discover Nearby",
    description: "Find people who share your interests, right around you",
    image: discoverImage,
  },
  {
    icon: Heart,
    title: "No Swipes",
    description: "Real connections through shared experiences, not algorithms",
    image: connectionImage,
  },
  {
    icon: MapPin,
    title: "Plan Moments",
    description: "Suggest meetups at real places, not endless texting",
    image: mapImage,
  },
  {
    icon: Sparkles,
    title: "AI Companion",
    description: "Gentle nudges and ice-breakers to help you connect",
    image: aiImage,
  },
];

export default function WelcomePage() {
  const navigate = useNavigate();
  const [currentFeature, setCurrentFeature] = useState(0);

  // Auto-advance carousel
  useEffect(() => {
    const timer = setInterval(() => {
      setCurrentFeature((prev) => (prev + 1) % features.length);
    }, 4000);
    return () => clearInterval(timer);
  }, []);

  // Shared Carousel Component
  const Carousel = ({ className, showDots = true }: { className?: string; showDots?: boolean }) => (
    <div className={cn("relative w-full max-w-sm mx-auto", className)}>
      <div className="relative h-72 md:h-96 lg:h-[500px] overflow-hidden rounded-3xl shadow-xl hover:shadow-2xl transition-shadow duration-500">
        {features.map((feature, index) => {
          const Icon = feature.icon;
          return (
            <div
              key={index}
              className={cn(
                "absolute inset-0 transition-all duration-700 ease-in-out",
                index === currentFeature
                  ? "opacity-100 translate-x-0 scale-100"
                  : "opacity-0 translate-x-10 scale-95"
              )}
            >
              {/* Background Image */}
              <img
                src={feature.image}
                alt={feature.title}
                className="absolute inset-0 w-full h-full object-cover"
              />

              {/* Gradient Overlay */}
              <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/40 to-transparent" />

              {/* Content */}
              <div className="absolute bottom-0 left-0 right-0 p-6 md:p-8 text-white">
                <div className="flex items-center gap-3 mb-3">
                  <div className="w-10 h-10 md:w-12 md:h-12 rounded-xl bg-white/20 backdrop-blur-md flex items-center justify-center">
                    <Icon className="w-5 h-5 md:w-6 md:h-6" />
                  </div>
                  <h3 className="font-bold text-xl md:text-2xl tracking-wide">{feature.title}</h3>
                </div>
                <p className="text-sm md:text-base text-white/90 leading-relaxed font-medium">
                  {feature.description}
                </p>
              </div>
            </div>
          );
        })}
      </div>

      {/* Dots */}
      {showDots && (
        <div className="flex justify-center gap-2 mt-6">
          {features.map((_, index) => (
            <button
              key={index}
              onClick={() => setCurrentFeature(index)}
              className={cn(
                "h-2 rounded-full transition-all duration-300 shadow-sm",
                index === currentFeature
                  ? "w-8 bg-primary"
                  : "w-2 bg-muted-foreground/30 hover:bg-primary/50"
              )}
            />
          ))}
        </div>
      )}
    </div>
  );

  return (
    <div className="min-h-screen bg-background flex flex-col lg:flex-row overflow-hidden">

      {/* LEFT SECTION: Branding & CTA */}
      <div className="flex-1 flex flex-col justify-center px-6 py-12 lg:px-24 lg:w-1/2 min-h-[50vh] lg:h-screen lg:overflow-y-auto">
        <div className="w-full max-w-lg mx-auto lg:mx-0">

          {/* Logo */}
          <div className="mb-8 lg:mb-16 animate-fade-in text-center lg:text-left">
            <div className="relative inline-block">
              <div className="absolute inset-0 blur-3xl bg-primary/20 rounded-full" />
              <h1 className="relative text-5xl md:text-7xl lg:text-8xl font-black tracking-tighter">
                <span className="text-primary">B</span>
                <span className="text-foreground">OND</span>
              </h1>
            </div>
            <p className="mt-4 text-xl md:text-2xl text-muted-foreground font-medium">
              Connect Deeply.
            </p>
          </div>

          {/* Mobile Visual (Visible only on lg and below) */}
          <div className="lg:hidden mb-12">
            <Carousel />
          </div>

          {/* Value Props & Copy (Desktop) */}
          <div className="hidden lg:block mb-12 space-y-6">
            <h2 className="text-3xl md:text-4xl font-bold leading-tight">
              Real Life Happens <br />
              <span className="text-primary">Off Screen</span>
            </h2>
            <p className="text-lg text-muted-foreground leading-relaxed max-w-md">
              Dating apps are broken. Bond brings you back to reality with curated meetups,
              shared interests, and an AI wingman that actually helps.
            </p>

            {/* Value Chips */}
            <div className="flex flex-wrap gap-3 pt-2">
              {["No swiping", "Real events", "AI Assistant", "Privacy First"].map((prop) => (
                <span key={prop} className="px-4 py-2 rounded-full bg-secondary/50 border border-secondary text-secondary-foreground text-sm font-semibold">
                  {prop}
                </span>
              ))}
            </div>
          </div>

          {/* CTA Section */}
          <div className="space-y-4 md:space-y-6">
            <Button
              onClick={() => navigate("/onboarding/register")}
              className="w-full h-14 md:h-16 rounded-full text-lg md:text-xl font-bold shadow-soft hover:shadow-lg hover:scale-[1.02] transition-all bg-primary text-primary-foreground"
            >
              Get Started
              <ArrowRight className="w-5 h-5 md:w-6 md:h-6 ml-2" />
            </Button>

            <Button
              variant="ghost"
              onClick={() => navigate("/onboarding/login")}
              className="w-full h-12 md:h-14 rounded-full text-base md:text-lg font-medium hover:bg-muted/50"
            >
              I already have an account
            </Button>

            <div className="flex flex-col gap-2 pt-6">
              <p className="text-center lg:text-left text-xs text-muted-foreground">
                By continuing, you agree to our{" "}
                <a href="#" className="font-semibold hover:text-primary transition-colors">Terms</a>{" "}
                and{" "}
                <a href="#" className="font-semibold hover:text-primary transition-colors">Privacy Policy</a>
              </p>
              <button
                onClick={() => { localStorage.clear(); window.location.reload(); }}
                className="text-[10px] text-muted-foreground/30 hover:text-primary/50 text-center lg:text-left uppercase tracking-widest mt-2"
              >
                Reset App Data
              </button>
            </div>
            <p className="text-center lg:text-left text-xs text-muted-foreground/60 pt-2">
              © 2026 Bond Inc. All Rights Reserved.
            </p>
          </div>

        </div>
      </div>

      {/* RIGHT SECTION: Desktop Visuals */}
      <div className="hidden lg:flex lg:w-1/2 bg-muted/10 relative items-center justify-center p-12 overflow-hidden h-screen">
        {/* Decorative Background Elements */}
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_top_right,_var(--tw-gradient-stops))] from-primary/5 via-background to-background" />
        <div className="absolute -top-20 -right-20 w-96 h-96 bg-primary/10 rounded-full blur-3xl opacity-50" />
        <div className="absolute bottom-0 left-0 w-full h-[50vh] bg-gradient-to-t from-background to-transparent" />

        {/* Desktop Carousel - Scaled Up */}
        <div className="relative z-10 w-full max-w-md transform scale-110">
          <Carousel />
        </div>
      </div>

    </div>
  );
}
