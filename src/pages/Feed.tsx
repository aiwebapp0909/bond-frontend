import { useState, useEffect } from "react";
import { useNavigate, useLocation } from "react-router-dom";
import { Menu, Bell, Plus, MessageCircle, Heart, Sparkles, Mic, Shield, X } from "lucide-react";
import { AppLayout } from "@/components/layout/AppLayout";
import { Avatar, AvatarImage, AvatarFallback } from "@/components/ui/avatar";
import { Button } from "@/components/ui/button";
import { Textarea } from "@/components/ui/textarea";
import { mockStories, mockPosts } from "@/data/mockData";
import { cn } from "@/lib/utils";
import { UserProfileSheet } from "@/components/features/UserProfileSheet";
import { BondCompanion } from "@/components/features/BondCompanion";
import { Wingman } from "@/components/features/Wingman";
import { Sheet, SheetContent, SheetHeader, SheetTitle } from "@/components/ui/sheet";
import { useAuth } from "@/context/AuthContext";

export default function FeedPage() {
  const navigate = useNavigate();
  const location = useLocation();
  const { user, isLoading } = useAuth();
  const [likedPosts, setLikedPosts] = useState<string[]>([]);
  const [selectedUser, setSelectedUser] = useState<any>(null); // Use any for now or specific User type
  const [isCompanionOpen, setIsCompanionOpen] = useState(false);
  const [companionContext, setCompanionContext] = useState<{ userName?: string; sharedInterests?: string[]; isExclusive?: boolean } | undefined>(undefined);
  const [showShareMoment, setShowShareMoment] = useState(false);
  const [momentText, setMomentText] = useState("");
  const [selectedCommentPost, setSelectedCommentPost] = useState<string | null>(null);
  const [showWingman, setShowWingman] = useState(true);

  useEffect(() => {
    if (!isLoading && !user) {
      navigate("/onboarding/login");
    }
  }, [isLoading, user, navigate]);

  useEffect(() => {
    const params = new URLSearchParams(location.search);
    if (params.get("openCompanion") === "true") {
      setIsCompanionOpen(true);
      // Clean up the URL
      navigate("/feed", { replace: true });
    }
  }, [location, navigate]);

  const toggleLike = (postId: string) => {
    setLikedPosts((prev) =>
      prev.includes(postId)
        ? prev.filter((id) => id !== postId)
        : [...prev, postId]
    );
  };

  const handleShareMoment = () => {
    if (momentText.trim()) {
      alert(`Moment shared: "${momentText}"`);
      setMomentText("");
      setShowShareMoment(false);
    }
  };

  const handleCommentClick = (postId: string) => {
    setSelectedCommentPost(postId);
  };

  if (isLoading) return null; // Or a fancy loader
  if (!user) return null;

  const isExclusive = user.relationship_status === "exclusive";

  return (
    <AppLayout>
      <div className="min-h-screen bg-background">
        {/* Header */}
        <header className="sticky top-0 z-30 bg-background/95 backdrop-blur-lg border-b border-border/50">
          <div className="flex items-center justify-between px-4 py-3">
            <button
              onClick={() => navigate("/settings")}
              className="w-10 h-10 rounded-full bg-muted flex items-center justify-center"
            >
              <Menu className="w-5 h-5" />
            </button>
            <h1 className="text-xl font-bold">
              <span className="text-primary">B</span>OND
            </h1>
            <button
              onClick={() => navigate("/notifications")}
              className="w-10 h-10 rounded-full bg-muted flex items-center justify-center relative"
            >
              <Bell className="w-5 h-5" />
              <span className="absolute top-1 right-1 w-2.5 h-2.5 rounded-full bg-primary" />
            </button>
          </div>
        </header>

        {isExclusive ? (
          /* Specialized Counseling Dashboard for Exclusive Users */
          <div className="px-6 py-12 flex flex-col items-center text-center max-w-lg mx-auto">
            <div className="w-24 h-24 rounded-full bg-primary/10 flex items-center justify-center mb-8 animate-pulse">
              <Sparkles className="w-12 h-12 text-primary" />
            </div>
            <h2 className="text-2xl font-bold mb-4">Relationship Counseling</h2>
            <p className="text-muted-foreground mb-10 leading-relaxed italic">
              "What God has joined together, let man not separate | Mark 10:9"
              <br />
              <span className="block mt-4 not-italic text-sm">
                Your account is currently in **Exclusive Mode**. We are here to support, protect, and rebuild your bond through spiritual and emotional guidance.
              </span>
            </p>

            <div className="w-full space-y-4">
              <Button
                onClick={() => setIsCompanionOpen(true)}
                className="w-full h-16 rounded-2xl text-lg font-bold gap-3 shadow-lg"
              >
                <Mic className="w-6 h-6" />
                Start Relationship Diagnosis
              </Button>

              <div className="grid grid-cols-2 gap-3">
                <div className="bg-card border border-border/50 p-4 rounded-2xl text-left">
                  <div className="w-8 h-8 rounded-full bg-primary/10 flex items-center justify-center mb-2">
                    <Heart className="w-4 h-4 text-primary" />
                  </div>
                  <p className="font-semibold text-sm">Bond Health</p>
                  <p className="text-[10px] text-muted-foreground">Ready for evaluation</p>
                </div>
                <div className="bg-card border border-border/50 p-4 rounded-2xl text-left">
                  <div className="w-8 h-8 rounded-full bg-primary/10 flex items-center justify-center mb-2">
                    <MessageCircle className="w-4 h-4 text-primary" />
                  </div>
                  <p className="font-semibold text-sm">Counseling Chat</p>
                  <p className="text-[10px] text-muted-foreground">24/7 AI Support</p>
                </div>
              </div>
            </div>

            <div className="mt-12 p-6 rounded-3xl bg-muted/30 border border-border/50 text-left w-full">
              <h3 className="text-sm font-bold mb-2 flex items-center gap-2">
                <Shield className="w-4 h-4 text-primary" />
                Private & Secure
              </h3>
              <p className="text-xs text-muted-foreground leading-relaxed">
                All counseling sessions are fully encrypted and confidential. Bond Companion uses principles aligned with Christian values to help you navigate your relationship journey.
              </p>
            </div>
          </div>
        ) : (
          /* Standard Social Feed for Non-Exclusive Users */
          <>
            {/* Stories */}
            <section className="px-4 py-4">
              <div className="flex gap-3 overflow-x-auto pb-2 -mx-4 px-4">
                {/* Add Story */}
                <div className="flex flex-col items-center gap-1 shrink-0">
                  <div className="relative">
                    <Avatar className="w-16 h-16 border-2 border-border">
                      <AvatarImage src={user.avatar} />
                      <AvatarFallback>You</AvatarFallback>
                    </Avatar>
                    <button className="absolute bottom-0 right-0 w-6 h-6 rounded-full bg-primary text-primary-foreground flex items-center justify-center text-xs border-2 border-background">
                      <Plus className="w-4 h-4" />
                    </button>
                  </div>
                  <span className="text-xs font-medium">Your Story</span>
                </div>

                {/* User Stories */}
                {mockStories.map((story) => (
                  <button
                    key={story.id}
                    onClick={() => setSelectedUser(story.user)}
                    className="flex flex-col items-center gap-1 shrink-0"
                  >
                    <div
                      className={cn(
                        "p-0.5 rounded-full",
                        story.hasUnread
                          ? "bg-gradient-to-tr from-primary to-primary/70"
                          : "bg-muted"
                      )}
                    >
                      <Avatar className="w-16 h-16 border-2 border-background">
                        <AvatarImage src={story.user.avatar} />
                        <AvatarFallback>
                          {story.user.name.charAt(0)}
                        </AvatarFallback>
                      </Avatar>
                    </div>
                    <span className="text-xs font-medium truncate w-16 text-center">
                      {story.user.name.split(" ")[0]}
                    </span>
                  </button>
                ))}
              </div>
            </section>

            {/* Create Post Prompt */}
            <section className="px-4 pb-4">
              <div className="flex items-center gap-3 p-4 rounded-2xl bg-muted/50 cursor-pointer hover:bg-muted/60 transition-colors" onClick={() => setShowShareMoment(true)}>
                <Avatar className="w-10 h-10">
                  <AvatarImage src={user.avatar} />
                  <AvatarFallback>You</AvatarFallback>
                </Avatar>
                <div className="flex-1">
                  <p className="text-sm text-muted-foreground">
                    Share a moment...
                  </p>
                </div>
                <button
                  onClick={(e) => {
                    e.stopPropagation();
                    setShowShareMoment(true);
                  }}
                  className="w-10 h-10 rounded-full bg-primary text-primary-foreground flex items-center justify-center hover:bg-primary/90 transition-colors"
                >
                  <Plus className="w-5 h-5" />
                </button>
              </div>
            </section>

            {/* Posts Feed */}
            <section className="space-y-4 pb-8">
              {mockPosts.map((post) => {
                const isLiked = likedPosts.includes(post.id);
                return (
                  <article key={post.id} className="bg-card border-y border-border/50">
                    {/* Post Header */}
                    <button
                      onClick={() => setSelectedUser(post.user)}
                      className="w-full flex items-center gap-3 p-4 text-left"
                    >
                      <div className="bond-story-ring">
                        <div className="bond-story-ring-inner">
                          <Avatar className="w-10 h-10">
                            <AvatarImage src={post.user.avatar} />
                            <AvatarFallback>
                              {post.user.name.charAt(0)}
                            </AvatarFallback>
                          </Avatar>
                        </div>
                      </div>
                      <div className="flex-1">
                        <p className="font-semibold text-sm">{post.user.name}</p>
                        <p className="text-xs text-muted-foreground">
                          {post.location}
                        </p>
                      </div>
                      <span className="text-xs text-muted-foreground">
                        {post.timestamp}
                      </span>
                    </button>

                    {/* Post Image */}
                    <div className="relative aspect-square bg-muted">
                      <img
                        src={post.images[0]}
                        alt={post.caption}
                        className="w-full h-full object-cover"
                      />
                    </div>

                    {/* Post Actions */}
                    <div className="p-4 space-y-3">
                      <div className="flex items-center gap-4">
                        <button
                          onClick={() => toggleLike(post.id)}
                          className="flex items-center gap-1.5 transition-colors"
                        >
                          <Heart
                            className={cn(
                              "w-6 h-6 transition-all",
                              isLiked
                                ? "fill-primary text-primary animate-heart-beat"
                                : "text-foreground"
                            )}
                          />
                          <span className="text-sm font-medium">
                            {post.likes + (isLiked ? 1 : 0)}
                          </span>
                        </button>
                        <button
                          onClick={() => handleCommentClick(post.id)}
                          className="flex items-center gap-1.5 hover:opacity-80 transition-opacity"
                        >
                          <MessageCircle className="w-6 h-6" />
                          <span className="text-sm font-medium">{post.comments}</span>
                        </button>
                      </div>

                      {/* Caption */}
                      <p className="text-sm">
                        <span className="font-semibold">{post.user.name}</span>{" "}
                        {post.caption}
                      </p>
                    </div>
                  </article>
                );
              })}
            </section>
          </>
        )}
      </div>

      {/* User Profile Sheet */}
      <UserProfileSheet
        user={selectedUser}
        isOpen={!!selectedUser}
        onClose={() => setSelectedUser(null)}
      />

      {/* Bond Companion */}
      <BondCompanion
        isOpen={isCompanionOpen}
        onClose={() => {
          setIsCompanionOpen(false);
          setCompanionContext(undefined);
        }}
        context={{
          userName: companionContext?.userName ?? user?.email?.split('@')[0],
          sharedInterests: companionContext?.sharedInterests ?? [],
          isExclusive: companionContext?.isExclusive ?? isExclusive
        }}
      />

      {/* Share Moment Modal */}
      <Sheet open={showShareMoment} onOpenChange={setShowShareMoment}>
        <SheetContent side="bottom" className="rounded-t-3xl">
          <SheetHeader>
            <SheetTitle>Share a Moment</SheetTitle>
          </SheetHeader>
          <div className="space-y-4 mt-4">
            <div>
              <p className="text-sm text-muted-foreground mb-2">What's on your mind?</p>
              <Textarea
                value={momentText}
                onChange={(e) => setMomentText(e.target.value)}
                placeholder="Share a moment, memory, or thought with your community..."
                className="min-h-32 rounded-2xl resize-none"
              />
            </div>
            <div className="flex gap-2">
              <Button
                variant="outline"
                className="flex-1 rounded-xl"
                onClick={() => {
                  setMomentText("");
                  setShowShareMoment(false);
                }}
              >
                Cancel
              </Button>
              <Button
                className="flex-1 rounded-xl"
                onClick={handleShareMoment}
                disabled={!momentText.trim()}
              >
                Share
              </Button>
            </div>
          </div>
        </SheetContent>
      </Sheet>

      {/* Comments Modal */}
      <Sheet open={!!selectedCommentPost} onOpenChange={() => setSelectedCommentPost(null)}>
        <SheetContent side="bottom" className="rounded-t-3xl">
          <SheetHeader>
            <SheetTitle>Comments</SheetTitle>
          </SheetHeader>
          <div className="space-y-4 mt-4 max-h-96 overflow-y-auto">
            <div className="space-y-3">
              {/* Sample comments */}
              {[
                { author: "Sarah", text: "This is so cool! 🎉", timestamp: "2 min ago" },
                { author: "Alex", text: "Love this!", timestamp: "5 min ago" },
                { author: "Jordan", text: "Amazing moment!", timestamp: "10 min ago" }
              ].map((comment, idx) => (
                <div key={idx} className="flex gap-3 p-3 rounded-xl bg-muted/50">
                  <Avatar className="w-8 h-8 shrink-0">
                    <AvatarFallback>{comment.author[0]}</AvatarFallback>
                  </Avatar>
                  <div className="flex-1 min-w-0">
                    <p className="font-medium text-sm">{comment.author}</p>
                    <p className="text-sm text-foreground">{comment.text}</p>
                    <p className="text-xs text-muted-foreground mt-1">{comment.timestamp}</p>
                  </div>
                </div>
              ))}
            </div>
            <div className="flex gap-2 pt-4 border-t border-border/50">
              <Textarea
                placeholder="Add a comment..."
                className="min-h-12 rounded-2xl resize-none text-sm"
              />
              <Button size="sm" className="rounded-full">
                Send
              </Button>
            </div>
          </div>
        </SheetContent>
      </Sheet>
    </AppLayout>
  );
}
