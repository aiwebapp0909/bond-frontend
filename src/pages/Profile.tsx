import { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import { ArrowLeft, Edit2, Settings, LogOut, Heart, Sparkles, MapPin, Calendar, Shield } from "lucide-react";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { toast } from "sonner";
import { useAuth } from "@/context/AuthContext";

export default function ProfilePage() {
  const navigate = useNavigate();
  const { user, isLoading, logout } = useAuth();

  const handleLogout = () => {
    logout();
    navigate("/onboarding/login");
  };

  const getRelationshipIcon = (type: string | null) => {
    if (!type) return <Sparkles className="w-4 h-4" />;
    if (type?.includes("Marriage")) return <Heart className="w-4 h-4 fill-current" />;
    return <Sparkles className="w-4 h-4" />;
  };

  if (isLoading) return null;
  if (!user) return null;


  return (
    <div className="min-h-screen bg-background pb-20">
      {/* Header */}
      <div className="sticky top-0 z-30 bg-background/80 backdrop-blur-lg border-b border-border/50">
        <div className="px-4 py-3 flex items-center justify-between">
          <Button variant="ghost" size="icon" onClick={() => navigate("/feed")} className="rounded-full">
            <ArrowLeft className="w-6 h-6" />
          </Button>
          <span className="font-semibold">My Profile</span>
          <Button variant="ghost" size="icon" onClick={() => navigate("/settings")} className="rounded-full">
            <Settings className="w-6 h-6" />
          </Button>
        </div>
      </div>

      <div className="p-6">
        {/* Profile Card */}
        <div className="flex flex-col items-center">
          <div className="relative mb-6">
            <Avatar className="w-32 h-32 border-4 border-background shadow-xl">
              <AvatarImage src={user.avatar || ""} className="object-cover" />
              <AvatarFallback className="text-4xl bg-muted">{user.name?.[0]}</AvatarFallback>
            </Avatar>
            <button onClick={() => navigate("/settings")} className="absolute bottom-0 right-0 w-10 h-10 bg-primary text-white rounded-full flex items-center justify-center border-4 border-background shadow-sm hover:scale-105 transition-transform">
              <Edit2 className="w-4 h-4" />
            </button>
          </div>

          <h1 className="text-2xl font-bold mb-1">{user.name}</h1>
          <p className="text-muted-foreground text-sm mb-4">@{user.username}</p>

          {/* Stats Row */}
          <div className="flex gap-4 mb-8 w-full max-w-sm justify-center">
            <div className="flex flex-col items-center p-3 bg-muted/30 rounded-2xl min-w-[80px]">
              <span className="font-bold text-lg">0</span>
              <span className="text-xs text-muted-foreground">Matches</span>
            </div>
            <div className="flex flex-col items-center p-3 bg-muted/30 rounded-2xl min-w-[80px]">
              <span className="font-bold text-lg">0</span>
              <span className="text-xs text-muted-foreground">Likes</span>
            </div>
            <div className="flex flex-col items-center p-3 bg-muted/30 rounded-2xl min-w-[80px]">
              <span className="font-bold text-lg">0</span>
              <span className="text-xs text-muted-foreground">Views</span>
            </div>
          </div>

          {/* Relationship Intent Badge */}
          <div className="w-full max-w-md space-y-6">
            <div className="bg-card border border-border/50 rounded-2xl p-4 shadow-sm">
              <h3 className="text-xs font-semibold uppercase text-muted-foreground mb-3 flex items-center gap-2">
                <Heart className="w-4 h-4" />
                Relational Intent
              </h3>
              <div className="flex items-center gap-3">
                <div className={`w-10 h-10 rounded-full flex items-center justify-center ${user.relationship_status?.includes('Marriage') ? 'bg-primary/10 text-primary' : 'bg-purple-500/10 text-purple-500'}`}>
                  {getRelationshipIcon(user.relationship_status)}
                </div>
                <div>
                  <p className="font-medium">{user.relationship_status || "Not specified"}</p>
                  <p className="text-xs text-muted-foreground">Visible on profile</p>
                </div>
              </div>
            </div>

            {/* Bio */}
            <div className="bg-card border border-border/50 rounded-2xl p-4 shadow-sm">
              <h3 className="text-xs font-semibold uppercase text-muted-foreground mb-3 flex items-center gap-2">
                <Sparkles className="w-4 h-4" />
                About Me
              </h3>
              <p className="text-sm leading-relaxed text-foreground/90">
                {user.bio || "No bio yet."}
              </p>
            </div>

            {/* Interests */}
            <div className="bg-card border border-border/50 rounded-2xl p-4 shadow-sm">
              <h3 className="text-xs font-semibold uppercase text-muted-foreground mb-3 flex items-center gap-2">
                <MapPin className="w-4 h-4" />
                Interests
              </h3>
              <div className="flex flex-wrap gap-2">
                {user.interests.map((interest, i) => (
                  <Badge key={i} variant="secondary" className="px-3 py-1.5 font-normal text-sm">
                    {interest}
                  </Badge>
                ))}
                {user.interests.length === 0 && <p className="text-sm text-muted-foreground italic">No interests added</p>}
              </div>
            </div>

            {/* Account Details */}
            <div className="space-y-2 pt-4">
              <div className="flex items-center justify-between p-3 hover:bg-muted/50 rounded-xl transition-colors cursor-pointer">
                <div className="flex items-center gap-3">
                  <div className="w-8 h-8 rounded-full bg-blue-500/10 flex items-center justify-center text-blue-500">
                    <Shield className="w-4 h-4" />
                  </div>
                  <span className="font-medium text-sm">Privacy Settings</span>
                </div>
                <span className="text-xs text-muted-foreground">{user.is_privacy_mode ? "On" : "Off"}</span>
              </div>

              <div className="flex items-center justify-between p-3 hover:bg-muted/50 rounded-xl transition-colors cursor-pointer">
                <div className="flex items-center gap-3">
                  <div className="w-8 h-8 rounded-full bg-orange-500/10 flex items-center justify-center text-orange-500">
                    <Calendar className="w-4 h-4" />
                  </div>
                  <span className="font-medium text-sm">Joined</span>
                </div>
                <span className="text-xs text-muted-foreground">
                  {user.created_at ? new Date(user.created_at).toLocaleDateString() : 'N/A'}
                </span>
              </div>
            </div>

            <Button
              variant="destructive"
              className="w-full h-12 rounded-xl mt-8"
              onClick={handleLogout}
            >
              <LogOut className="w-4 h-4 mr-2" />
              Log Out
            </Button>
          </div>
        </div>
      </div>
    </div>
  );
}
