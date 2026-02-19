import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { ArrowLeft, ArrowRight, Mail, Lock, User, Eye, EyeOff } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { cn } from "@/lib/utils";
import { SocialAuthOverlay } from "@/components/SocialAuthOverlay";

export default function RegisterPage() {
  const navigate = useNavigate();
  const [showPassword, setShowPassword] = useState(false);
  const [formData, setFormData] = useState({
    username: "",
    email: "",
    password: "",
    intent: "seeking_commitment",
  });
  const [socialAuth, setSocialAuth] = useState<{ isOpen: boolean; provider: string }>({
    isOpen: false,
    provider: "",
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    // Save to localStorage safely
    let currentData = {};
    try {
      const stored = localStorage.getItem("onboarding_data");
      if (stored) currentData = JSON.parse(stored);
    } catch (e) {
      console.warn("Corrupted onboarding data, resetting.");
      localStorage.removeItem("onboarding_data");
    }

    localStorage.setItem("onboarding_data", JSON.stringify({ ...currentData, ...formData }));

    navigate("/onboarding/verification");
  };

  const handleSocialComplete = () => {
    // Save mock social data safely
    let currentData = {};
    try {
      const stored = localStorage.getItem("onboarding_data");
      if (stored) currentData = JSON.parse(stored);
    } catch (e) {
      localStorage.removeItem("onboarding_data");
    }

    localStorage.setItem("onboarding_data", JSON.stringify({
      ...currentData,
      method: socialAuth.provider,
      email: `user@${socialAuth.provider.toLowerCase()}.com`,
      username: `Member_${Math.floor(Math.random() * 1000)}`
    }));

    setSocialAuth({ ...socialAuth, isOpen: false });
    navigate("/onboarding/verification");
  };

  const socialButtons = [
    {
      name: "Google",
      icon: (
        <svg className="w-5 h-5" viewBox="0 0 24 24">
          <path d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z" fill="#4285F4" />
          <path d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z" fill="#34A853" />
          <path d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l2.85-2.21-1.19-2.63z" fill="#FBBC05" />
          <path d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z" fill="#EA4335" />
        </svg>
      ),
      bg: "bg-white border border-border"
    },
    {
      name: "Apple",
      icon: (
        <svg className="w-5 h-5 fill-current" viewBox="0 0 24 24">
          <path d="M17.05 20.28c-.98.95-2.05.88-3.08.4-1.09-.5-2.08-.48-3.24 0-1.44.62-2.2.44-3.06-.4C2.79 15.25 3.51 7.59 9.05 7.31c1.35.07 2.29.74 3.08.74 1.18 0 2.45-1.02 3.65-.95 2.76.2 4.15 1.76 4.67 2.5-4.14 2-3.41 7.7 1.07 9.5-.75 2.1-1.9 4.26-4.47 6.8zM12.03 7.25c-.15-2.23 1.66-4.07 3.74-4.25.29 2.58-2.34 4.5-3.74 4.25z" />
        </svg>
      ),
      bg: "bg-foreground text-background"
    },
    {
      name: "Facebook",
      icon: (
        <svg className="w-5 h-5 fill-current" viewBox="0 0 24 24">
          <path d="M24 12.073c0-6.627-5.373-12-12-12s-12 5.373-12 12c0 5.99 4.388 10.954 10.125 11.854v-8.385H7.078v-3.47h3.047V9.43c0-3.007 1.792-4.669 4.533-4.669 1.312 0 2.686.235 2.686.235v2.953H15.83c-1.491 0-1.956.925-1.956 1.874v2.25h3.328l-.532 3.47h-2.796v8.385C19.612 23.027 24 18.062 24 12.073z" />
        </svg>
      ),
      bg: "bg-[#1877F2] text-white"
    },
  ];

  return (
    <div className="min-h-screen bg-background flex flex-col">
      {/* Header */}
      <div className="flex items-center px-4 py-4">
        <button
          onClick={() => navigate("/")}
          className="w-10 h-10 rounded-full bg-muted flex items-center justify-center hover:bg-muted/80 transition-colors"
        >
          <ArrowLeft className="w-5 h-5" />
        </button>
        <div className="flex-1 text-center">
          <span className="text-sm text-muted-foreground">Step 1 of 4</span>
        </div>
        <div className="w-10" />
      </div>

      {/* Progress Bar */}
      <div className="px-6 mb-8">
        <div className="h-1 bg-muted rounded-full overflow-hidden">
          <div className="h-full w-1/4 bg-primary rounded-full transition-all duration-500" />
        </div>
      </div>

      {/* Content */}
      <div className="flex-1 px-6">
        <h1 className="text-2xl font-bold mb-2">Create your account</h1>
        <p className="text-muted-foreground mb-8">
          Join a community of genuine connections
        </p>

        <form onSubmit={handleSubmit} className="space-y-4">
          {/* Username */}
          <div className="relative">
            <User className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-muted-foreground" />
            <Input
              type="text"
              placeholder="Username"
              value={formData.username}
              onChange={(e) =>
                setFormData({ ...formData, username: e.target.value })
              }
              className="h-14 pl-12 rounded-2xl bg-muted/50 border-0 focus-visible:ring-primary"
              required
            />
          </div>

          {/* Email */}
          <div className="relative">
            <Mail className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-muted-foreground" />
            <Input
              type="email"
              placeholder="Email"
              value={formData.email}
              onChange={(e) =>
                setFormData({ ...formData, email: e.target.value })
              }
              className="h-14 pl-12 rounded-2xl bg-muted/50 border-0 focus-visible:ring-primary"
              required
            />
          </div>

          {/* Password */}
          <div className="relative">
            <Lock className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-muted-foreground" />
            <Input
              type={showPassword ? "text" : "password"}
              placeholder="Password"
              value={formData.password}
              onChange={(e) =>
                setFormData({ ...formData, password: e.target.value })
              }
              className="h-14 pl-12 pr-12 rounded-2xl bg-muted/50 border-0 focus-visible:ring-primary"
              required
            />
            <button
              type="button"
              onClick={() => setShowPassword(!showPassword)}
              className="absolute right-4 top-1/2 -translate-y-1/2 text-muted-foreground hover:text-foreground"
            >
              {showPassword ? (
                <EyeOff className="w-5 h-5" />
              ) : (
                <Eye className="w-5 h-5" />
              )}
            </button>
          </div>

          {/* Relationship Intent */}
          <div className="space-y-6 pt-2">
            <div className="space-y-3">
              <label className="text-xs font-semibold uppercase text-muted-foreground tracking-wider px-1">
                Relational Intent
              </label>
              <div className="grid grid-cols-1 gap-3">
                {[
                  { id: "seeking_commitment", label: "Seeking Commitment", icon: "💍" },
                  { id: "open_to_relationship", label: "Open to Relationship", icon: "🌱" },
                  { id: "social_only", label: "Social Only", icon: "🤝" }
                ].map((option) => (
                  <button
                    key={option.id}
                    type="button"
                    onClick={() => setFormData({ ...formData, intent: option.id })}
                    className={cn(
                      "flex items-center gap-4 px-4 h-16 rounded-2xl border-2 transition-all text-left",
                      formData.intent === option.id
                        ? "border-primary bg-primary/5 text-foreground"
                        : "border-muted bg-muted/30 text-muted-foreground hover:bg-muted/50"
                    )}
                  >
                    <span className="text-xl">{option.icon}</span>
                    <span className="font-medium text-sm">{option.label}</span>
                  </button>
                ))}
              </div>
            </div>
          </div>

          <Button
            type="submit"
            className="w-full h-14 rounded-full text-base font-semibold shadow-soft mt-6"
          >
            Continue
            <ArrowRight className="w-5 h-5 ml-2" />
          </Button>
        </form>

        {/* Divider */}
        <div className="flex items-center gap-4 my-8">
          <div className="flex-1 h-px bg-border" />
          <span className="text-sm text-muted-foreground">or continue with</span>
          <div className="flex-1 h-px bg-border" />
        </div>

        {/* Social Buttons */}
        <div className="flex justify-center gap-4">
          {socialButtons.map((social) => (
            <button
              key={social.name}
              type="button"
              onClick={() => setSocialAuth({ isOpen: true, provider: social.name })}
              className={cn(
                "w-14 h-14 rounded-2xl flex items-center justify-center text-lg font-semibold transition-transform hover:scale-105 active:scale-95",
                social.bg
              )}
            >
              {social.icon}
            </button>
          ))}
        </div>

        <SocialAuthOverlay
          isOpen={socialAuth.isOpen}
          provider={socialAuth.provider}
          onComplete={handleSocialComplete}
        />
      </div>

      {/* Footer */}
      <div className="px-6 py-8">
        <p className="text-center text-sm text-muted-foreground">
          Already have an account?{" "}
          <button
            onClick={() => navigate("/onboarding/login")}
            className="text-primary font-medium hover:underline"
          >
            Sign in
          </button>
        </p>
      </div>
    </div>
  );
}
