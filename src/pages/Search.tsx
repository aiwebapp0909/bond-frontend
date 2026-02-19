import { useState } from "react";
import { Search as SearchIcon, X, MapPin, Sliders } from "lucide-react";
import { AppLayout } from "@/components/layout/AppLayout";
import { Input } from "@/components/ui/input";
import { Avatar, AvatarImage, AvatarFallback } from "@/components/ui/avatar";
import { mockUsers, INTERESTS, getSharedInterests } from "@/data/mockData";
import { cn } from "@/lib/utils";
import { useAuth } from "@/context/AuthContext";

export default function SearchPage() {
  const { user: currentUser, isLoading } = useAuth();
  const [query, setQuery] = useState("");
  const [selectedInterest, setSelectedInterest] = useState<string | null>(null);
  const [showAdvancedFilters, setShowAdvancedFilters] = useState(false);

  if (isLoading) return null;
  if (!currentUser) return null;

  const filteredUsers = mockUsers.filter((user) => {
    const matchesQuery =
      query === "" ||
      user.name.toLowerCase().includes(query.toLowerCase()) ||
      user.interests.some((i) =>
        i.toLowerCase().includes(query.toLowerCase())
      );
    const matchesInterest =
      !selectedInterest || user.interests.includes(selectedInterest);
    return matchesQuery && matchesInterest;
  });

  return (
    <AppLayout>
      <div className="min-h-screen bg-background">
        {/* Search Header */}
        <header className="sticky top-0 z-30 bg-background/95 backdrop-blur-lg border-b border-border/50 px-4 py-3">
          <div className="relative">
            <SearchIcon className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-muted-foreground" />
            <Input
              type="text"
              placeholder="Search people or interests..."
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              className="h-12 pl-12 pr-12 rounded-2xl bg-muted/50 border-0 focus-visible:ring-primary"
            />
            {query && (
              <button
                onClick={() => setQuery("")}
                className="absolute right-4 top-1/2 -translate-y-1/2 text-muted-foreground hover:text-foreground"
              >
                <X className="w-5 h-5" />
              </button>
            )}
          </div>
        </header>

        {/* Filter Chips */}
        <section className="px-4 py-3 border-b border-border/50">
          <div className="flex gap-2 overflow-x-auto pb-2 -mx-4 px-4">
            <button
              onClick={() => setSelectedInterest(null)}
              className={cn(
                "shrink-0 px-4 py-2 rounded-full text-sm font-medium transition-all",
                !selectedInterest
                  ? "bg-primary text-primary-foreground"
                  : "bg-muted text-foreground hover:bg-muted/80"
              )}
            >
              All
            </button>
            {INTERESTS.slice(0, 8).map((interest) => (
              <button
                key={interest}
                onClick={() =>
                  setSelectedInterest(
                    selectedInterest === interest ? null : interest
                  )
                }
                className={cn(
                  "shrink-0 px-4 py-2 rounded-full text-sm font-medium transition-all",
                  selectedInterest === interest
                    ? "bg-primary text-primary-foreground"
                    : "bg-muted text-foreground hover:bg-muted/80"
                )}
              >
                {interest}
              </button>
            ))}
            <button
              onClick={() => setShowAdvancedFilters(!showAdvancedFilters)}
              className={cn(
                "shrink-0 w-10 h-10 rounded-full flex items-center justify-center transition-colors",
                showAdvancedFilters ? "bg-primary text-primary-foreground" : "bg-muted text-foreground hover:bg-muted/80"
              )}
            >
              <Sliders className="w-4 h-4" />
            </button>
          </div>
        </section>

        {/* Results */}
        <section className="px-4 py-4">
          <p className="text-sm text-muted-foreground mb-4">
            {filteredUsers.length} people found
          </p>

          <div className="space-y-3">
            {filteredUsers.map((user) => {
              const shared = getSharedInterests(currentUser, user);
              return (
                <div
                  key={user.id}
                  className="flex items-center gap-3 p-4 rounded-2xl bg-card border border-border/50 shadow-card transition-all hover:shadow-elevated"
                >
                  <div className="relative">
                    <Avatar className="w-14 h-14">
                      <AvatarImage src={user.avatar} />
                      <AvatarFallback>{user.name.charAt(0)}</AvatarFallback>
                    </Avatar>
                    {user.isOnline && (
                      <span className="absolute bottom-0 right-0 w-3.5 h-3.5 rounded-full bg-bond-online border-2 border-card" />
                    )}
                  </div>
                  <div className="flex-1 min-w-0">
                    <div className="flex items-center gap-2">
                      <p className="font-semibold">{user.name}</p>
                      {user.isVerified && (
                        <span className="w-4 h-4 rounded-full bg-primary text-primary-foreground flex items-center justify-center text-[10px]">
                          ✓
                        </span>
                      )}
                    </div>
                    <p className="text-xs text-muted-foreground flex items-center gap-1 mt-0.5">
                      <MapPin className="w-3 h-3" />
                      {user.distance} away
                    </p>
                    <div className="flex flex-wrap gap-1 mt-2">
                      {shared.slice(0, 3).map((interest) => (
                        <span
                          key={interest}
                          className="px-2 py-0.5 rounded-full bg-accent text-accent-foreground text-[10px] font-medium"
                        >
                          {interest}
                        </span>
                      ))}
                      {shared.length > 3 && (
                        <span className="px-2 py-0.5 rounded-full bg-muted text-muted-foreground text-[10px]">
                          +{shared.length - 3}
                        </span>
                      )}
                    </div>
                  </div>
                </div>
              );
            })}
          </div>

          {filteredUsers.length === 0 && (
            <div className="text-center py-12">
              <div className="w-16 h-16 rounded-full bg-muted flex items-center justify-center mx-auto mb-4">
                <SearchIcon className="w-8 h-8 text-muted-foreground" />
              </div>
              <h3 className="font-semibold mb-2">No one found</h3>
              <p className="text-sm text-muted-foreground">
                Try adjusting your search or filters
              </p>
            </div>
          )}
        </section>
      </div>
    </AppLayout>
  );
}
