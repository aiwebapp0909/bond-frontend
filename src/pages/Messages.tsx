import { useNavigate } from "react-router-dom";
import { ArrowLeft } from "lucide-react";
import { Avatar, AvatarImage, AvatarFallback } from "@/components/ui/avatar";
import { mockUsers } from "@/data/mockData";
import { Button } from "@/components/ui/button";

export default function MessagesPage() {
  const navigate = useNavigate();

  return (
    <div className="min-h-screen bg-background">
      <header className="sticky top-0 z-30 bg-background/95 backdrop-blur-lg border-b border-border/50">
        <div className="flex items-center gap-3 px-4 py-3">
          <button
            onClick={() => navigate(-1)}
            className="w-10 h-10 rounded-full bg-muted flex items-center justify-center hover:bg-muted/80 transition-colors shrink-0"
          >
            <ArrowLeft className="w-5 h-5" />
          </button>
          <div className="flex-1">
            <h2 className="text-lg font-semibold">Messages</h2>
            <p className="text-xs text-muted-foreground">Private conversations</p>
          </div>
        </div>
      </header>

      <div className="p-4 space-y-3">
        {mockUsers.map((user) => (
          <div
            key={user.id}
            className="flex items-center gap-3 p-3 rounded-xl bg-card border border-border/50 hover:bg-muted transition-colors cursor-pointer"
            onClick={() => navigate("/chat/" + user.id, { state: { user } })}
          >
            <Avatar className="w-12 h-12">
              <AvatarImage src={user.avatar} />
              <AvatarFallback>{user.name.charAt(0)}</AvatarFallback>
            </Avatar>
            <div className="flex-1 min-w-0">
              <p className="font-medium text-sm truncate">{user.name}</p>
              <p className="text-xs text-muted-foreground truncate">{user.bio}</p>
            </div>
            <div className="text-right">
              <p className="text-xs text-muted-foreground">{user.distance}</p>
              <Button size="sm" variant="ghost">Open</Button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
