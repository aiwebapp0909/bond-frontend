import { useState } from "react";
import { MapPin, Navigation, Clock, Users, ChevronRight, Coffee, Star } from "lucide-react";
import { useNavigate } from "react-router-dom";
import { AppLayout } from "@/components/layout/AppLayout";
import { Avatar, AvatarImage, AvatarFallback } from "@/components/ui/avatar";
import { Button } from "@/components/ui/button";
import { mockUsers, mockMoments, getSharedInterests, type User } from "@/data/mockData";
import { funPlaces, getPlaceEmoji, type Place } from "@/data/placesData";
import { cn } from "@/lib/utils";
import mapBg from "@/assets/map-bg.png";
import { UserProfileSheet } from "@/components/features/UserProfileSheet";
import { BondCompanion } from "@/components/features/BondCompanion";
import {
  Sheet,
  SheetContent,
  SheetHeader,
  SheetTitle,
} from "@/components/ui/sheet";

import { useAuth } from "@/context/AuthContext";

export default function DiscoverPage() {
  const navigate = useNavigate();
  const { user, isLoading } = useAuth();
  const [selectedUser, setSelectedUser] = useState<User | null>(null);
  const [selectedPlace, setSelectedPlace] = useState<Place | null>(null);
  const [showCompanion, setShowCompanion] = useState(false);
  const [companionContext, setCompanionContext] = useState<{ userName?: string; sharedInterests?: string[] }>({});
  const [viewMode, setViewMode] = useState<"people" | "places">("people");

  if (isLoading) return null;
  if (!user) return null;

  const nearbyUsers = mockUsers.map((mUser) => ({
    ...mUser,
    sharedInterests: getSharedInterests(user as any, mUser),
  }));

  const handleUserClick = (user: User) => {
    setSelectedUser(user);
  };

  const handleOpenCompanion = (targetUser: User) => {
    const shared = getSharedInterests(user as any, targetUser);
    setCompanionContext({ userName: targetUser.name, sharedInterests: shared });
    setSelectedUser(null);
    setShowCompanion(true);
  };

  return (
    <AppLayout showWingman={false}>
      <div className="min-h-screen bg-background">
        {/* Header */}
        <header className="sticky top-0 z-30 bg-background/95 backdrop-blur-lg border-b border-border/50">
          <div className="flex items-center justify-between px-4 py-3">
            <div>
              <h1 className="text-xl font-bold">Discover</h1>
              <p className="text-xs text-muted-foreground flex items-center gap-1">
                <MapPin className="w-3 h-3" />
                San Francisco, CA
              </p>
            </div>
            <div className="flex gap-2">
              <button
                onClick={() => setViewMode("people")}
                className={cn(
                  "h-9 px-4 rounded-full text-sm font-medium flex items-center gap-2 transition-colors",
                  viewMode === "people" ? "bg-primary text-primary-foreground" : "bg-accent text-accent-foreground"
                )}
              >
                <Users className="w-4 h-4" />
                People
              </button>
              <button
                onClick={() => setViewMode("places")}
                className={cn(
                  "h-9 px-4 rounded-full text-sm font-medium flex items-center gap-2 transition-colors",
                  viewMode === "places" ? "bg-primary text-primary-foreground" : "bg-accent text-accent-foreground"
                )}
              >
                <Coffee className="w-4 h-4" />
                Places
              </button>
            </div>
          </div>
        </header>


        {/* Map Placeholder */}
        <section className="relative h-72 bg-muted overflow-hidden">
          <div
            className="absolute inset-0 opacity-80"
            style={{
              backgroundImage: `url(${mapBg})`,
              backgroundSize: "cover",
              backgroundPosition: "center",
            }}
          />
          {/* Fallback gradient overlay - made lighter for digital look */}
          <div className="absolute inset-0 bg-gradient-to-b from-white/10 to-white/30" />

          {viewMode === "people" ? (
            /* User Pins */
            <div className="absolute inset-0">
              {nearbyUsers.slice(0, 4).map((user, idx) => {
                const positions = [
                  { top: "30%", left: "25%" },
                  { top: "45%", left: "60%" },
                  { top: "55%", left: "35%" },
                  { top: "35%", left: "75%" },
                ];
                const pos = positions[idx];
                return (
                  <button
                    key={user.id}
                    onClick={() => handleUserClick(user)}
                    className="absolute transition-all duration-300 hover:scale-110 hover:z-10"
                    style={{ top: pos.top, left: pos.left }}
                  >
                    <div className="relative">
                      <div
                        className={cn(
                          "p-0.5 rounded-full",
                          user.isOnline
                            ? "bg-gradient-to-tr from-primary to-primary/70"
                            : "bg-muted"
                        )}
                      >
                        <Avatar className="w-12 h-12 border-2 border-background shadow-elevated">
                          <AvatarImage src={user.avatar} />
                          <AvatarFallback>{user.name.charAt(0)}</AvatarFallback>
                        </Avatar>
                      </div>
                      {user.isOnline && (
                        <span className="absolute bottom-0 right-0 w-3 h-3 rounded-full bg-green-500 border-2 border-background" />
                      )}
                      {/* Shared interests badge */}
                      {user.sharedInterests && user.sharedInterests.length > 0 && (
                        <span className="absolute -top-1 -right-1 w-5 h-5 rounded-full bg-primary text-primary-foreground text-[10px] font-bold flex items-center justify-center">
                          {user.sharedInterests.length}
                        </span>
                      )}
                    </div>
                  </button>
                );
              })}

              {/* Current User Pin (center) */}
              <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2">
                <div className="relative">
                  <div className="absolute inset-0 animate-ping bg-primary/30 rounded-full" />
                  <div className="p-0.5 rounded-full bg-gradient-to-tr from-primary to-primary/70 relative">
                    <Avatar className="w-14 h-14 border-3 border-background shadow-elevated">
                      <AvatarImage src={user.avatar} />
                      <AvatarFallback>You</AvatarFallback>
                    </Avatar>
                  </div>
                </div>
              </div>
            </div>
          ) : (
            /* Place Pins */
            <div className="absolute inset-0">
              {funPlaces.map((place) => (
                <button
                  key={place.id}
                  onClick={() => setSelectedPlace(place)}
                  className="absolute transition-all duration-300 hover:scale-110 hover:z-10"
                  style={{ top: place.position.top, left: place.position.left }}
                >
                  <div className="w-10 h-10 rounded-full bg-card shadow-elevated flex items-center justify-center text-lg">
                    {getPlaceEmoji(place.type)}
                  </div>
                </button>
              ))}

              {/* Current User Pin (center) */}
              <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2">
                <div className="relative">
                  <div className="absolute inset-0 animate-ping bg-primary/30 rounded-full" />
                  <div className="p-0.5 rounded-full bg-gradient-to-tr from-primary to-primary/70 relative">
                    <Avatar className="w-14 h-14 border-3 border-background shadow-elevated">
                      <AvatarImage src={user.avatar} />
                      <AvatarFallback>You</AvatarFallback>
                    </Avatar>
                  </div>
                </div>
              </div>
            </div>
          )}

          {/* Map Controls */}
          <div className="absolute bottom-4 right-4 flex flex-col gap-2">
            <button
              onClick={() => alert("Location tracking coming soon!")}
              className="w-10 h-10 rounded-full bg-card shadow-card flex items-center justify-center hover:bg-muted transition-colors"
            >
              <Navigation className="w-5 h-5 text-primary" />
            </button>
          </div>
        </section>

        {viewMode === "people" ? (
          <>
            {/* Nearby Users */}
            <section className="px-4 py-4">
              <div className="flex items-center justify-between mb-3">
                <h2 className="font-semibold">People Nearby</h2>
                <button
                  onClick={() => navigate("/search")}
                  className="text-sm text-primary font-medium hover:opacity-80 transition-opacity"
                >
                  See all
                </button>
              </div>

              <div className="flex gap-3 overflow-x-auto pb-2 -mx-4 px-4">
                {nearbyUsers.map((user) => (
                  <button
                    key={user.id}
                    onClick={() => handleUserClick(user)}
                    className="shrink-0 w-36 p-3 rounded-2xl bg-card border border-border/50 shadow-card text-left transition-colors hover:bg-muted/50"
                  >
                    <div className="flex flex-col items-center text-center">
                      <div className="relative mb-2">
                        <Avatar className="w-14 h-14">
                          <AvatarImage src={user.avatar} />
                          <AvatarFallback>{user.name.charAt(0)}</AvatarFallback>
                        </Avatar>
                        {user.isOnline && (
                          <span className="absolute bottom-0 right-0 w-3.5 h-3.5 rounded-full bg-green-500 border-2 border-card" />
                        )}
                      </div>
                      <p className="font-medium text-sm truncate w-full">
                        {user.name}
                      </p>
                      <p className="text-xs text-muted-foreground mb-2">
                        {user.distance}
                      </p>
                      {user.sharedInterests && user.sharedInterests.length > 0 && (
                        <div className="flex flex-wrap justify-center gap-1">
                          {user.sharedInterests.slice(0, 2).map((interest) => (
                            <span
                              key={interest}
                              className="px-2 py-0.5 rounded-full bg-accent text-accent-foreground text-[10px]"
                            >
                              {interest}
                            </span>
                          ))}
                        </div>
                      )}
                    </div>
                  </button>
                ))}
              </div>
            </section>

            {/* Reserved Moments */}
            <section className="px-4 py-4">
              <div className="flex items-center justify-between mb-3">
                <h2 className="font-semibold flex items-center gap-2">
                  <Clock className="w-4 h-4 text-primary" />
                  Your Moments
                </h2>
                <button
                  onClick={() => alert("Moment planning feature coming soon!")}
                  className="text-sm text-primary font-medium hover:opacity-80 transition-opacity"
                >
                  Plan new
                </button>
              </div>

              <div className="space-y-3">
                {mockMoments.map((moment) => (
                  <div
                    key={moment.id}
                    className="p-4 rounded-2xl bg-card border border-border/50 shadow-card"
                  >
                    <div className="flex items-start gap-3">
                      <div className="w-12 h-12 rounded-xl bg-accent flex items-center justify-center text-2xl">
                        {moment.type === "coffee" && "☕"}
                        {moment.type === "walk" && "🚶"}
                        {moment.type === "dinner" && "🍽️"}
                        {moment.type === "activity" && "🎯"}
                      </div>
                      <div className="flex-1 min-w-0">
                        <p className="font-semibold text-sm">{moment.venue}</p>
                        <p className="text-xs text-muted-foreground truncate">
                          {moment.address}
                        </p>
                        <div className="flex items-center gap-2 mt-2">
                          <span className="text-xs text-primary font-medium">
                            {moment.date} • {moment.time}
                          </span>
                        </div>
                      </div>
                      <div className="flex -space-x-2">
                        {moment.participants.map((participant) => (
                          <Avatar
                            key={participant.id}
                            className="w-8 h-8 border-2 border-card"
                          >
                            <AvatarImage src={participant.avatar} />
                            <AvatarFallback>
                              {participant.name.charAt(0)}
                            </AvatarFallback>
                          </Avatar>
                        ))}
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </section>
          </>
        ) : (
          /* Fun Places List */
          <section className="px-4 py-4">
            <div className="flex items-center justify-between mb-3">
              <h2 className="font-semibold">Fun Places to Go</h2>
              <button className="text-sm text-primary font-medium">Filter</button>
            </div>

            <div className="space-y-3">
              {funPlaces.map((place) => (
                <button
                  key={place.id}
                  onClick={() => setSelectedPlace(place)}
                  className="w-full p-4 rounded-2xl bg-card border border-border/50 shadow-card text-left transition-colors hover:bg-muted/50"
                >
                  <div className="flex gap-3">
                    <img
                      src={place.image}
                      alt={place.name}
                      className="w-20 h-20 rounded-xl object-cover shrink-0"
                    />
                    <div className="flex-1 min-w-0">
                      <div className="flex items-start justify-between">
                        <div>
                          <p className="font-semibold text-sm">{place.name}</p>
                          <p className="text-xs text-muted-foreground">{place.address}</p>
                        </div>
                        <div className="flex items-center gap-1">
                          <Star className="w-4 h-4 text-amber-500 fill-amber-500" />
                          <span className="text-sm font-medium">{place.rating}</span>
                        </div>
                      </div>
                      <div className="flex flex-wrap gap-1 mt-2">
                        {place.tags.slice(0, 3).map((tag) => (
                          <span
                            key={tag}
                            className="px-2 py-0.5 rounded-full bg-accent text-accent-foreground text-[10px]"
                          >
                            {tag}
                          </span>
                        ))}
                      </div>
                      <p className="text-xs text-primary mt-2">
                        Perfect for: {place.perfectFor[0]}
                      </p>
                    </div>
                  </div>
                </button>
              ))}
            </div>
          </section>
        )}

        {/* Empty State Encouragement */}
        <section className="px-4 py-8 pb-24">
          <div className="p-6 rounded-3xl bg-gradient-to-br from-accent to-accent/50 text-center">
            <div className="w-16 h-16 rounded-full bg-primary/10 flex items-center justify-center mx-auto mb-4">
              <Users className="w-8 h-8 text-primary" />
            </div>
            <h3 className="font-semibold mb-2">Ready to Bond?</h3>
            <p className="text-sm text-muted-foreground mb-4">
              There are {nearbyUsers.length} people nearby who share your
              interests. Take the first step!
            </p>
            <Button className="rounded-full shadow-soft">
              Explore Connections
              <ChevronRight className="w-4 h-4 ml-1" />
            </Button>
          </div>
        </section>
      </div>

      {/* User Profile Sheet */}
      <UserProfileSheet
        user={selectedUser}
        isOpen={!!selectedUser}
        onClose={() => setSelectedUser(null)}
      />

      {/* Bond Companion */}
      <BondCompanion
        isOpen={showCompanion}
        onClose={() => setShowCompanion(false)}
        context={companionContext}
      />

      {/* Place Detail Sheet */}
      <Sheet open={!!selectedPlace} onOpenChange={(open) => !open && setSelectedPlace(null)}>
        <SheetContent side="bottom" className="h-[60vh] rounded-t-3xl">
          {selectedPlace && (
            <div className="space-y-4">
              <SheetHeader>
                <div className="flex items-center gap-3">
                  <div className="w-12 h-12 rounded-full bg-accent flex items-center justify-center text-2xl">
                    {getPlaceEmoji(selectedPlace.type)}
                  </div>
                  <div>
                    <SheetTitle>{selectedPlace.name}</SheetTitle>
                    <p className="text-sm text-muted-foreground">{selectedPlace.address}</p>
                  </div>
                </div>
              </SheetHeader>

              <img
                src={selectedPlace.image}
                alt={selectedPlace.name}
                className="w-full h-40 rounded-2xl object-cover"
              />

              <div className="flex items-center gap-4">
                <div className="flex items-center gap-1">
                  <Star className="w-5 h-5 text-amber-500 fill-amber-500" />
                  <span className="font-semibold">{selectedPlace.rating}</span>
                </div>
                <div className="text-muted-foreground">
                  {"$".repeat(selectedPlace.priceLevel)}
                </div>
              </div>

              <div>
                <p className="text-sm font-medium mb-2">Perfect for</p>
                <div className="flex flex-wrap gap-2">
                  {selectedPlace.perfectFor.map((item) => (
                    <span
                      key={item}
                      className="px-3 py-1 rounded-full bg-primary/10 text-primary text-sm"
                    >
                      {item}
                    </span>
                  ))}
                </div>
              </div>

              <Button className="w-full rounded-full h-12">
                Suggest This Place for a Moment
              </Button>
            </div>
          )}
        </SheetContent>
      </Sheet>
    </AppLayout>
  );
}
