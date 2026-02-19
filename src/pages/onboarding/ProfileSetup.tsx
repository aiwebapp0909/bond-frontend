import { useState, useEffect } from "react";
import { useNavigate, useLocation } from "react-router-dom";
import { ArrowLeft, ArrowRight, Camera, Shield, Heart } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Switch } from "@/components/ui/switch";
import { Avatar, AvatarImage, AvatarFallback } from "@/components/ui/avatar";

export default function ProfileSetupPage() {
  const navigate = useNavigate();
  const [formData, setFormData] = useState({
    name: "",
    bio: "",
    privacyMode: false,
    isExclusive: false,
  });
  const [avatar, setAvatar] = useState<string | null>(null);

  // Check for incoming state (from Avatar generator)
  const location = useLocation();

  useEffect(() => {
    if (location.state?.avatar) {
      setAvatar(location.state.avatar);
    }
    if (location.state?.privacyModeEnabled) {
      setFormData(prev => ({ ...prev, privacyMode: true }));
    }
  }, [location.state]);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    let currentData = {};
    try {
      const stored = localStorage.getItem("onboarding_data");
      if (stored) currentData = JSON.parse(stored);
    } catch (e) {
      localStorage.removeItem("onboarding_data");
    }

    localStorage.setItem("onboarding_data", JSON.stringify({
      ...currentData,
      displayName: formData.name,
      bio: formData.bio,
      isPrivacyMode: formData.privacyMode,
      isExclusive: formData.isExclusive,
      avatar
    }));
    navigate("/onboarding/relationship-quiz-intro");
  };

  const handlePrivacyToggle = (checked: boolean) => {
    if (checked) {
      // User wants privacy mode -> Send to Avatar Creation
      navigate("/onboarding/avatar-creation");
    } else {
      setFormData(prev => ({ ...prev, privacyMode: false }));
    }
  };

  return (
    <div className="min-h-screen bg-background flex flex-col">
      {/* Header */}
      <div className="flex items-center px-4 py-4">
        <button
          onClick={() => navigate("/onboarding/register")}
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
      <div className="flex-1 px-6">
        <h1 className="text-2xl font-bold mb-2">Set up your profile</h1>
        <p className="text-muted-foreground mb-4">
          Help others get to know you
        </p>
        <div className="mb-8 p-4 rounded-2xl bg-primary/5 border border-primary/10">
          <p className="text-xs text-center text-muted-foreground italic leading-relaxed">
            "Therefore what God has joined together, let man not separate." | Mark 10:9
          </p>
          <p className="text-[10px] text-center text-muted-foreground/70 mt-2">
            Bond's mission: Building meaningful connections aligned with God's vision
          </p>
        </div>

        <form onSubmit={handleSubmit} className="space-y-6">
          {/* Avatar Upload */}
          <div className="flex justify-center mb-8">
            <div className="relative">
              <Avatar className="w-28 h-28 border-4 border-accent">
                {avatar ? (
                  <AvatarImage src={avatar} />
                ) : (
                  <AvatarFallback className="bg-muted text-2xl">
                    {formData.name ? formData.name.charAt(0).toUpperCase() : "?"}
                  </AvatarFallback>
                )}
              </Avatar>
              <button
                type="button"
                className="absolute bottom-0 right-0 w-10 h-10 rounded-full bg-primary text-primary-foreground flex items-center justify-center shadow-soft hover:scale-105 transition-transform"
              >
                <Camera className="w-5 h-5" />
              </button>
            </div>
          </div>

          {/* Name */}
          <div className="space-y-2">
            <label className="text-sm font-medium">Display Name</label>
            <Input
              type="text"
              placeholder="How should we call you?"
              value={formData.name}
              onChange={(e) =>
                setFormData({ ...formData, name: e.target.value })
              }
              className="h-14 rounded-2xl bg-muted/50 border-0 focus-visible:ring-primary"
            />
          </div>


          {/* Bio */}
          <div className="space-y-2">
            <label className="text-sm font-medium">Short Bio</label>
            <textarea
              placeholder="Tell us a bit about yourself..."
              value={formData.bio}
              onChange={(e) =>
                setFormData({ ...formData, bio: e.target.value })
              }
              className="w-full h-24 px-4 py-3 rounded-2xl bg-muted/50 border-0 focus:ring-2 focus:ring-primary resize-none text-base"
              maxLength={150}
            />
            <p className="text-xs text-muted-foreground text-right">
              {formData.bio.length}/150
            </p>
          </div>

          {/* Privacy Mode */}
          <div className="flex items-center justify-between p-4 rounded-2xl bg-accent/50">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-full bg-primary/10 flex items-center justify-center">
                <Shield className="w-5 h-5 text-primary" />
              </div>
              <div>
                <p className="font-medium text-sm">Privacy Mode</p>
                <p className="text-xs text-muted-foreground">
                  Show only avatar, hide name
                </p>
              </div>
            </div>
            <Switch
              checked={formData.privacyMode}
              onCheckedChange={handlePrivacyToggle}
            />
          </div>

          {/* Exclusive Relationship Question */}
          <div className="space-y-4">
            <div className="flex items-center justify-between p-4 rounded-2xl bg-primary/5 border border-primary/10">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-full bg-primary/10 flex items-center justify-center">
                  <Heart className="w-5 h-5 text-primary" />
                </div>
                <div className="flex-1 pr-4">
                  <p className="font-medium text-sm">Are you already in an exclusive relationship?</p>
                </div>
              </div>
              <Switch
                checked={formData.isExclusive}
                onCheckedChange={(checked) => setFormData({ ...formData, isExclusive: checked })}
              />
            </div>
            <p className="text-[11px] text-muted-foreground/80 px-2 leading-relaxed italic text-center">
              Bond is aligned with God's vision of a romantic relationship of 1 man & 1 woman.
              {formData.isExclusive && (
                <span className="block mt-1 text-primary/70 font-medium">
                  Exclusive members get specialized AI relationship counseling via Bond Companion.
                </span>
              )}
            </p>
          </div>

          <Button
            type="submit"
            className="w-full h-14 rounded-full text-base font-semibold shadow-soft mt-6"
          >
            Continue
            <ArrowRight className="w-5 h-5 ml-2" />
          </Button>
        </form>

      </div>

      {/* Skip Option */}
      <div className="px-6 py-8">
        <button
          onClick={() => navigate("/onboarding/interests")}
          className="w-full text-center text-sm text-muted-foreground hover:text-foreground transition-colors"
        >
          Skip for now
        </button>
      </div>
    </div>
  );
}
