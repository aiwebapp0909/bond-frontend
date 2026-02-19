import { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import {
  ArrowLeft, User as UserIcon, Bell, Shield, Lock, Eye, Moon, Globe,
  HelpCircle, FileText, LogOut, ChevronRight, Heart, MessageCircle,
  Camera, Smartphone, Trash2
} from "lucide-react";
import { Switch } from "@/components/ui/switch";
import { Avatar, AvatarImage, AvatarFallback } from "@/components/ui/avatar";
import { cn } from "@/lib/utils";
import { useAuth } from "@/context/AuthContext";

interface SettingItem {
  icon: React.ElementType;
  label: string;
  description?: string;
  action?: "navigate" | "toggle" | "danger";
  path?: string;
  value?: boolean;
}

const settingSections = [
  {
    title: "Account",
    items: [
      { icon: UserIcon, label: "Edit Profile", description: "Update your photos and bio", action: "navigate" as const },
      { icon: Camera, label: "Avatar Settings", description: "AI-enhanced or natural photo", action: "navigate" as const },
      { icon: Shield, label: "Verification", description: "Verify your identity", action: "navigate" as const },
    ],
  },
  {
    title: "Privacy & Safety",
    items: [
      { icon: Eye, label: "Privacy Mode", description: "Control who can see you", action: "toggle" as const, value: false },
      { icon: Lock, label: "Blocked Users", description: "Manage blocked accounts", action: "navigate" as const },
      { icon: Heart, label: "Bond Preferences", description: "Who you're open to meeting", action: "navigate" as const },
    ],
  },
  {
    title: "Notifications",
    items: [
      { icon: Bell, label: "Push Notifications", description: "New bonds and messages", action: "toggle" as const, value: true },
      { icon: MessageCircle, label: "Message Notifications", description: "Direct messages", action: "toggle" as const, value: true },
      { icon: Heart, label: "Bond Requests", description: "When someone wants to bond", action: "toggle" as const, value: true },
    ],
  },
  {
    title: "App Settings",
    items: [
      { icon: Moon, label: "Dark Mode", description: "Toggle dark theme", action: "toggle" as const, value: false },
      { icon: Globe, label: "Language", description: "English", action: "navigate" as const },
      { icon: Smartphone, label: "App Permissions", description: "Location, Camera, Notifications", action: "navigate" as const },
    ],
  },
  {
    title: "Support",
    items: [
      { icon: HelpCircle, label: "Help Center", description: "FAQs and support", action: "navigate" as const },
      { icon: FileText, label: "Community Guidelines", description: "How we keep Bond safe", action: "navigate" as const },
      { icon: FileText, label: "Terms & Privacy", description: "Legal information", action: "navigate" as const },
    ],
  },
  {
    title: "Account Actions",
    items: [
      { icon: LogOut, label: "Log Out", action: "danger" as const },
      { icon: Trash2, label: "Delete Account", description: "Permanently remove your data", action: "danger" as const },
    ],
  },
];

export default function SettingsPage() {
  const navigate = useNavigate();
  const { user, isLoading, logout } = useAuth();
  const [toggleStates, setToggleStates] = useState<Record<string, boolean>>({
    "Privacy Mode": false,
    "Push Notifications": true,
    "Message Notifications": true,
    "Bond Requests": true,
    "Dark Mode": false,
  });

  useEffect(() => {
    // Initialize theme from localStorage
    const theme = localStorage.getItem("theme");
    if (theme === "dark") {
      document.documentElement.classList.add("dark");
      setToggleStates(prev => ({ ...prev, ["Dark Mode"]: true }));
    }
  }, []);

  const handleToggle = (label: string) => {
    setToggleStates(prev => {
      const next = { ...prev, [label]: !prev[label] };
      // Persist dark mode and apply class immediately
      if (label === "Dark Mode") {
        if (!prev["Dark Mode"]) {
          document.documentElement.classList.add("dark");
          localStorage.setItem("theme", "dark");
        } else {
          document.documentElement.classList.remove("dark");
          localStorage.setItem("theme", "light");
        }
      }
      return next;
    });
  };

  const handleNavigateFor = (label: string) => {
    switch (label) {
      case "Edit Profile":
        navigate("/profile");
        break;
      case "Avatar Settings":
        navigate("/settings/avatar");
        break;
      case "Verification":
        navigate("/onboarding/verification");
        break;
      case "Blocked Users":
        navigate("/settings/blocked");
        break;
      case "Bond Preferences":
        navigate("/settings/preferences");
        break;
      case "Language":
        alert("Language settings coming soon");
        break;
      case "App Permissions":
        alert("Open your OS settings to manage permissions");
        break;
      case "Help Center":
        navigate("/help");
        break;
      case "Community Guidelines":
        navigate("/guidelines");
        break;
      case "Terms & Privacy":
        navigate("/legal");
        break;
      default:
        navigate("/settings");
    }
  };

  const handleLogout = () => {
    logout();
    navigate("/onboarding/login");
  };

  const mapIntent = (intent: string) => {
    switch (intent) {
      case "seeking_commitment":
        return "Seeking long-term commitment / marriage";
      case "open_to_relationship":
        return "Open to a relationship (slow build)";
      case "social_only":
        return "Social / friendship only";
      default:
        return intent ? intent.replace(/_/g, " ") : "Not set";
    }
  };

  if (isLoading) return null;
  if (!user) return null;

  return (
    <div className="min-h-screen bg-background text-foreground">
      {/* Header */}
      <header className="sticky top-0 z-30 bg-background/95 backdrop-blur-lg border-b border-border/50">
        <div className="flex items-center gap-3 px-4 py-3">
          <button
            onClick={() => navigate(-1)}
            className="w-10 h-10 rounded-full bg-muted flex items-center justify-center"
          >
            <ArrowLeft className="w-5 h-5" />
          </button>
          <h1 className="text-xl font-bold">Settings</h1>
        </div>
      </header>

      {/* Profile Quick View */}
      <section className="px-4 py-4">
        <button
          onClick={() => navigate("/profile")}
          className="w-full flex items-center gap-3 p-4 rounded-2xl bg-card border border-border/50 hover:bg-muted/50 transition-colors text-left"
        >
          <Avatar className="w-14 h-14">
            <AvatarImage src={user.avatar} />
            <AvatarFallback>{user.name?.[0]}</AvatarFallback>
          </Avatar>
          <div className="flex-1">
            <p className="font-semibold">{user.name}</p>
            <p className="text-sm text-muted-foreground">@{user.username || 'user'}</p>
          </div>
          <ChevronRight className="w-5 h-5 text-muted-foreground" />
        </button>
      </section>

      {/* Account Details */}
      <section className="px-4 pb-6">
        <div className="rounded-2xl bg-primary/10 border border-primary/20 p-4 space-y-2">
          <h3 className="text-sm font-semibold text-primary mb-3">Account Details</h3>
          <div className="space-y-2 text-sm">
            <div className="flex justify-between">
              <span className="text-muted-foreground">Email:</span>
              <span className="font-medium">{user.email}</span>
            </div>
            <div className="flex justify-between">
              <span className="text-muted-foreground">Intent:</span>
              <span className="font-medium">{mapIntent(user.intent)}</span>
            </div>
            <div className="flex justify-between">
              <span className="text-muted-foreground">Status:</span>
              <span className="font-medium capitalize">{user.relationship_status}</span>
            </div>
          </div>
        </div>
      </section>

      {/* Settings Sections */}
      <section className="px-4 pb-8 space-y-6">
        {settingSections.map((section) => (
          <div key={section.title}>
            <h3 className="text-sm font-semibold text-muted-foreground mb-2 px-1">
              {section.title}
            </h3>
            <div className="rounded-2xl bg-card border border-border/50 overflow-hidden">
              {section.items.map((item, idx) => {
                const Icon = item.icon;
                const isDanger = item.action === "danger";
                const isToggle = item.action === "toggle";

                return (
                  <button
                    key={item.label}
                    onClick={() => {
                      if (isToggle) return;
                      if (isDanger) {
                        if (item.label === "Log Out") return handleLogout();
                        if (item.label === "Delete Account") {
                          if (confirm("Are you sure you want to permanently delete your account? This action cannot be undone.")) {
                            api.delete("/users/me").then(() => {
                              logout();
                              navigate("/onboarding/login");
                            }).catch(err => {
                              console.error(err);
                              alert("Failed to delete account. Please try again.");
                            });
                          }
                          return;
                        }
                        return;
                      }
                      return handleNavigateFor(item.label);
                    }}
                    className={cn(
                      "w-full flex items-center gap-3 p-4 transition-colors text-left",
                      idx !== section.items.length - 1 && "border-b border-border/50",
                      isDanger ? "text-destructive" : "hover:bg-muted/50 text-foreground"
                    )}
                  >
                    <div className={cn(
                      "w-10 h-10 rounded-full flex items-center justify-center",
                      isDanger ? "bg-destructive/10" : "bg-accent"
                    )}>
                      <Icon className="w-5 h-5" />
                    </div>
                    <div className="flex-1">
                      <p className="font-medium text-sm">{item.label}</p>
                      {item.description && (
                        <p className="text-xs text-muted-foreground">{item.description}</p>
                      )}
                    </div>
                    {isToggle ? (
                      <Switch
                        checked={toggleStates[item.label]}
                        onCheckedChange={() => handleToggle(item.label)}
                      />
                    ) : !isDanger && (
                      <ChevronRight className="w-5 h-5 text-muted-foreground" />
                    )}
                  </button>
                );
              })}
            </div>
          </div>
        ))}
      </section>

      {/* App Version */}
      <div className="text-center pb-8 text-sm text-muted-foreground">
        Bond v1.0.0 • © 2026 Bond Inc. All Rights Reserved.
      </div>
    </div>
  );
}
