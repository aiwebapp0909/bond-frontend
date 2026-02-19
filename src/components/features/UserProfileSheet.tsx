import { useState } from "react";
import { useNavigate } from "react-router-dom";
import {
  X, MapPin, Calendar, Heart, MessageCircle, Shield,
  ChevronRight, Play, Coffee, Sparkles, Copy, RefreshCw
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { Avatar, AvatarImage, AvatarFallback } from "@/components/ui/avatar";
import { Badge } from "@/components/ui/badge";
import type { User } from "@/data/mockData";
import { getSharedInterests } from "@/data/mockData";
import { cn } from "@/lib/utils";
import { useAuth } from "@/context/AuthContext";
import {
  Sheet,
  SheetContent,
  SheetHeader,
} from "@/components/ui/sheet";
import {
  Dialog,
  DialogContent,
} from "@/components/ui/dialog";

interface Story {
  id: string;
  type: "image" | "video";
  url: string;
  timestamp: string;
}

interface UserProfileSheetProps {
  user: User | null;
  isOpen: boolean;
  onClose: () => void;
  onProposeMonent?: (user: User) => void;
  onOpenCompanion?: (user: User) => void;
}

// Mock stories for users
const mockUserStories: Record<string, Story[]> = {
  "1": [
    { id: "s1", type: "image", url: "https://images.unsplash.com/photo-1506905925346-21bda4d32df4?w=400&h=600&fit=crop", timestamp: "2h ago" },
    { id: "s2", type: "image", url: "https://images.unsplash.com/photo-1469474968028-56623f02e42e?w=400&h=600&fit=crop", timestamp: "5h ago" },
  ],
  "2": [
    { id: "s3", type: "image", url: "https://images.unsplash.com/photo-1551632811-561732d1e306?w=400&h=600&fit=crop", timestamp: "1h ago" },
  ],
};

// Mock favorite places
const mockFavoritePlaces = [
  { name: "Blue Bottle Coffee", type: "coffee" as const },
  { name: "Dolores Park", type: "outdoors" as const },
  { name: "SFMOMA", type: "culture" as const },
];

// Mock looking for preferences
const lookingForOptions = [
  "Long-term relationship",
  "Meaningful connections",
  "Marriage-minded",
  "Taking it slow",
];

function generateIceBreaker(prompt: string, user: User, shared: string[], regen = false) {
  // Simple template-based generator — can be replaced with AI API later
  const variants = [] as string[];
  if (shared.includes("Photography")) {
    variants.push(`I noticed you're into photography — what's your favorite subject to shoot? I'm trying to get better at golden hour shots.`);
    variants.push(`Your photos are great! Do you have a favorite lens or go-to location for shots?`);
  }
  if (shared.includes("Hiking")) {
    variants.push(`I see you're into hiking — what's the most memorable trail you've been on? I'm collecting recommendations.`);
    variants.push(`Trail question: if you could hike anywhere tomorrow, where would you go and why?`);
  }
  // Generic variants
  variants.push(`Hi ${user.name}! I noticed we share some interests — what's one hobby you're really passionate about?`);
  variants.push(`Hey ${user.name}, I loved your profile — what's a recent small win or moment that made your day?`);

  if (variants.length === 0) return `Hi ${user.name}! I'd love to hear more about what you enjoy doing.`;
  // Choose a variant; if regen requested, randomize more aggressively
  const idx = regen ? Math.floor(Math.random() * variants.length) : 0;
  return variants[idx];
}

export function UserProfileSheet({
  user,
  isOpen,
  onClose,
  onProposeMonent,
  onOpenCompanion
}: UserProfileSheetProps) {
  const navigate = useNavigate();
  const { user: currentUser, isLoading } = useAuth();
  const [activeStoryIndex, setActiveStoryIndex] = useState(0);
  const [showStories, setShowStories] = useState(false);
  const [iceBreakerOpen, setIceBreakerOpen] = useState(false);
  const [iceBreakerText, setIceBreakerText] = useState<string>("");
  const [lastPrompt, setLastPrompt] = useState<string | null>(null);

  if (isLoading) return null;

  if (!user) return null;

  const sharedInterests = currentUser ? getSharedInterests(currentUser as any, user) : [];
  const stories = mockUserStories[user.id] || [];
  const hasStories = stories.length > 0;
  const lookingFor = lookingForOptions[parseInt(user.id) % lookingForOptions.length];

  return (
    <>
      <Sheet open={isOpen} onOpenChange={(open) => !open && onClose()}>
        <SheetContent side="bottom" className="h-[90vh] rounded-t-3xl p-0">
          <div className="flex flex-col h-full overflow-hidden">
            {/* Profile Header with Cover */}
            <div className="relative h-48 bg-gradient-to-b from-primary/20 to-accent shrink-0">
              {/* Close Button */}
              <button
                onClick={onClose}
                className="absolute top-4 right-4 z-10 w-8 h-8 rounded-full bg-background/80 backdrop-blur flex items-center justify-center"
              >
                <X className="w-4 h-4" />
              </button>

              {/* Avatar */}
              <div className="absolute -bottom-12 left-1/2 -translate-x-1/2">
                <button
                  onClick={() => hasStories && setShowStories(true)}
                  className={cn(
                    "relative p-1 rounded-full",
                    hasStories && "bg-gradient-to-tr from-primary to-primary/70"
                  )}
                >
                  <Avatar className="w-28 h-28 border-4 border-background">
                    <AvatarImage src={user.avatar} />
                    <AvatarFallback className="text-2xl">{user.name.charAt(0)}</AvatarFallback>
                  </Avatar>
                  {user.isVerified && (
                    <div className="absolute bottom-1 right-1 w-8 h-8 rounded-full bg-primary text-primary-foreground flex items-center justify-center border-2 border-background">
                      <Shield className="w-4 h-4" />
                    </div>
                  )}
                  {hasStories && (
                    <div className="absolute top-0 right-0 w-6 h-6 rounded-full bg-primary text-primary-foreground flex items-center justify-center text-xs font-bold">
                      {stories.length}
                    </div>
                  )}
                </button>
              </div>
            </div>

            {/* Profile Content */}
            <div className="flex-1 overflow-y-auto pt-16 pb-24">
              {/* Name and Basic Info */}
              <div className="text-center px-4 mb-6">
                <div className="flex items-center justify-center gap-2">
                  <h2 className="text-2xl font-bold">{user.name}</h2>
                  {user.isOnline && (
                    <span className="w-3 h-3 rounded-full bg-green-500 animate-pulse" />
                  )}
                </div>
                <p className="text-muted-foreground mt-1">{user.bio}</p>

                <div className="flex items-center justify-center gap-4 mt-3 text-sm text-muted-foreground">
                  <span className="flex items-center gap-1">
                    <MapPin className="w-4 h-4" />
                    {user.distance || "Nearby"}
                  </span>
                  <span className="flex items-center gap-1">
                    <Heart className="w-4 h-4 text-primary" />
                    {sharedInterests.length} shared
                  </span>
                </div>
              </div>

              {/* Looking For */}
              <div className="px-4 mb-6">
                <div className="p-4 rounded-2xl bg-primary/5 border border-primary/20">
                  <p className="text-sm text-muted-foreground mb-1">Looking for</p>
                  <p className="font-medium text-primary">{lookingFor}</p>
                </div>
              </div>

              {/* Shared Interests */}
              {sharedInterests.length > 0 && (
                <div className="px-4 mb-6">
                  <h3 className="font-semibold mb-3 flex items-center gap-2">
                    <Sparkles className="w-4 h-4 text-primary" />
                    Shared Interests
                  </h3>
                  <div className="flex flex-wrap gap-2">
                    {sharedInterests.map((interest) => (
                      <Badge key={interest} variant="secondary" className="rounded-full px-3 py-1">
                        {interest}
                      </Badge>
                    ))}
                  </div>
                </div>
              )}

              {/* All Interests */}
              <div className="px-4 mb-6">
                <h3 className="font-semibold mb-3">All Interests</h3>
                <div className="flex flex-wrap gap-2">
                  {user.interests.map((interest) => (
                    <Badge
                      key={interest}
                      variant={sharedInterests.includes(interest) ? "default" : "outline"}
                      className="rounded-full px-3 py-1"
                    >
                      {interest}
                    </Badge>
                  ))}
                </div>
              </div>

              {/* Favorite Places */}
              <div className="px-4 mb-6">
                <h3 className="font-semibold mb-3 flex items-center gap-2">
                  <MapPin className="w-4 h-4 text-primary" />
                  Favorite Places
                </h3>
                <div className="space-y-2">
                  {mockFavoritePlaces.map((place) => (
                    <div
                      key={place.name}
                      className="flex items-center gap-3 p-3 rounded-xl bg-muted/50"
                    >
                      <div className="w-10 h-10 rounded-full bg-accent flex items-center justify-center">
                        <Coffee className="w-5 h-5 text-primary" />
                      </div>
                      <span className="font-medium text-sm">{place.name}</span>
                    </div>
                  ))}
                </div>
              </div>

              {/* Availability */}
              {user.availability && user.availability.length > 0 && (
                <div className="px-4 mb-6">
                  <h3 className="font-semibold mb-3 flex items-center gap-2">
                    <Calendar className="w-4 h-4 text-primary" />
                    Usually Available
                  </h3>
                  <div className="flex flex-wrap gap-2">
                    {user.availability.map((day) => (
                      <Badge key={day} variant="outline" className="rounded-full px-3 py-1">
                        {day}
                      </Badge>
                    ))}
                  </div>
                </div>
              )}
            </div>

            {/* Action Buttons */}
            <div className="absolute bottom-0 left-0 right-0 p-4 bg-gradient-to-t from-background via-background to-transparent pt-8">
              <div className="flex gap-3">
                <Button
                  variant="outline"
                  className="flex-1 h-12 rounded-full"
                  onClick={() => {
                    // generate initial ice breaker when opening
                    const shared = currentUser ? getSharedInterests(currentUser as any, user) : [];
                    const prompt = shared.length ? `ice breaker about ${shared[0]}` : `ice breaker for ${user.name}`;
                    setLastPrompt(prompt);
                    setIceBreakerText(generateIceBreaker(prompt, user, shared));
                    setIceBreakerOpen(true);
                  }}
                >
                  <Sparkles className="w-5 h-5 mr-2" />
                  Get Ice Breaker
                </Button>
                <Button
                  className="flex-1 h-12 rounded-full shadow-soft"
                  onClick={() => navigate("/chat/" + user.id, { state: { user } })}
                >
                  <Heart className="w-5 h-5 mr-2" />
                  Propose Moment
                </Button>
              </div>
            </div>
          </div>
        </SheetContent>
      </Sheet>

      {/* Ice Breaker Modal */}
      <Dialog open={iceBreakerOpen} onOpenChange={setIceBreakerOpen}>
        <DialogContent className="max-w-sm rounded-3xl p-0 bg-primary/95 border-primary shadow-2xl overflow-hidden">
          <div className="relative p-8 text-center">
            {/* Close Button */}
            <button
              onClick={() => setIceBreakerOpen(false)}
              className="absolute top-4 right-4 w-8 h-8 rounded-full bg-white/20 flex items-center justify-center hover:bg-white/30 transition-colors"
            >
              <X className="w-4 h-4 text-white" />
            </button>

            {/* Content */}
            <div className="space-y-6 pt-4">
              <h2 className="text-2xl font-bold text-white">Perfect Ice Breaker!</h2>

              {/* Ice Breaker Text Box */}
              <div className="bg-white/10 backdrop-blur border border-white/20 rounded-2xl p-6">
                <p className="text-lg leading-relaxed text-white font-medium">{iceBreakerText}</p>
              </div>

              {/* Copy Button with Icon */}
              <button
                onClick={async () => {
                  try {
                    await navigator.clipboard.writeText(iceBreakerText);
                    alert("✓ Copied to clipboard!");
                  } catch (err) {
                    console.error(err);
                  }
                }}
                className="w-full flex items-center justify-center gap-3 bg-white text-primary px-6 py-3 rounded-2xl font-semibold hover:bg-white/90 transition-colors shadow-lg"
              >
                <Copy className="w-5 h-5" />
                Copy to Clipboard
              </button>

              {/* Regenerate Button */}
              <button
                onClick={() => {
                  const shared = currentUser ? getSharedInterests(currentUser as any, user) : [];
                  const prompt = lastPrompt ?? (shared.length ? `ice breaker about ${shared[0]}` : `ice breaker for ${user.name}`);
                  setLastPrompt(prompt + ` ${Math.random().toString(36).slice(2, 6)}`);
                  setIceBreakerText(generateIceBreaker(prompt, user, shared, true));
                }}
                className="w-full flex items-center justify-center gap-3 bg-white/20 text-white px-6 py-3 rounded-2xl font-semibold border border-white/30 hover:bg-white/30 transition-colors"
              >
                <RefreshCw className="w-5 h-5" />
                Regenerate
              </button>
            </div>
          </div>
        </DialogContent>
      </Dialog>
      {/* Stories Viewer */}
      {showStories && hasStories && (
        <div className="fixed inset-0 z-[100] bg-black">
          {/* Progress Bars */}
          <div className="absolute top-4 left-4 right-4 flex gap-1 z-10">
            {stories.map((_, idx) => (
              <div key={idx} className="flex-1 h-0.5 bg-white/30 rounded-full overflow-hidden">
                <div
                  className={cn(
                    "h-full bg-white rounded-full",
                    idx < activeStoryIndex ? "w-full" : idx === activeStoryIndex ? "w-full animate-story-progress" : "w-0"
                  )}
                />
              </div>
            ))}
          </div>

          {/* User Info */}
          <div className="absolute top-8 left-4 right-4 flex items-center gap-3 z-10">
            <Avatar className="w-10 h-10 border-2 border-white">
              <AvatarImage src={user.avatar} />
              <AvatarFallback>{user.name.charAt(0)}</AvatarFallback>
            </Avatar>
            <div className="flex-1">
              <p className="font-semibold text-white text-sm">{user.name}</p>
              <p className="text-xs text-white/70">{stories[activeStoryIndex]?.timestamp}</p>
            </div>
            <button
              onClick={() => setShowStories(false)}
              className="w-8 h-8 rounded-full bg-white/20 flex items-center justify-center"
            >
              <X className="w-5 h-5 text-white" />
            </button>
          </div>

          {/* Story Content */}
          <div
            className="absolute inset-0 flex items-center justify-center"
            onClick={(e) => {
              const rect = e.currentTarget.getBoundingClientRect();
              const x = e.clientX - rect.left;
              if (x < rect.width / 2) {
                setActiveStoryIndex(prev => Math.max(0, prev - 1));
              } else {
                if (activeStoryIndex >= stories.length - 1) {
                  setShowStories(false);
                } else {
                  setActiveStoryIndex(prev => prev + 1);
                }
              }
            }}
          >
            <img
              src={stories[activeStoryIndex]?.url}
              alt="Story"
              className="max-w-full max-h-full object-contain"
            />
          </div>
        </div>
      )}
    </>
  );
}
