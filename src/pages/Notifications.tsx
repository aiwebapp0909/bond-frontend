import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { 
  ArrowLeft, Heart, MessageCircle, MapPin, Star, Users, 
  Calendar, CheckCheck, Sparkles, Bell
} from "lucide-react";
import { Avatar, AvatarImage, AvatarFallback } from "@/components/ui/avatar";
import { Button } from "@/components/ui/button";
import { mockUsers } from "@/data/mockData";
import { cn } from "@/lib/utils";

interface Notification {
  id: string;
  type: "bond_request" | "message" | "moment" | "nearby" | "system" | "match";
  title: string;
  message: string;
  timestamp: string;
  read: boolean;
  user?: typeof mockUsers[0];
  action?: string;
}

const mockNotifications: Notification[] = [
  {
    id: "1",
    type: "bond_request",
    title: "New Bond Request",
    message: "Sarah wants to bond with you!",
    timestamp: "2 min ago",
    read: false,
    user: mockUsers[0],
    action: "View Profile",
  },
  {
    id: "2",
    type: "match",
    title: "You're Bonded! 💞",
    message: "You and Alex are now bonded. Start a conversation!",
    timestamp: "1 hour ago",
    read: false,
    user: mockUsers[1],
    action: "Say Hi",
  },
  {
    id: "3",
    type: "message",
    title: "New Message",
    message: "Emma sent you a message",
    timestamp: "3 hours ago",
    read: true,
    user: mockUsers[2],
  },
  {
    id: "4",
    type: "moment",
    title: "Moment Reminder",
    message: "Your coffee date with Marcus is tomorrow at 10 AM",
    timestamp: "5 hours ago",
    read: true,
    user: mockUsers[3],
    action: "View Details",
  },
  {
    id: "5",
    type: "nearby",
    title: "Someone Nearby",
    message: "Yuki is nearby and shares 3 interests with you",
    timestamp: "Yesterday",
    read: true,
    user: mockUsers[4],
    action: "Say Hi",
  },
  {
    id: "6",
    type: "system",
    title: "Welcome to Bond!",
    message: "Complete your profile to start connecting with people nearby",
    timestamp: "2 days ago",
    read: true,
    action: "Complete Profile",
  },
];

const getNotificationIcon = (type: Notification["type"]) => {
  switch (type) {
    case "bond_request": return Heart;
    case "message": return MessageCircle;
    case "moment": return Calendar;
    case "nearby": return MapPin;
    case "match": return Star;
    default: return Bell;
  }
};

const getNotificationColor = (type: Notification["type"]) => {
  switch (type) {
    case "bond_request": return "bg-primary/10 text-primary";
    case "message": return "bg-blue-500/10 text-blue-500";
    case "moment": return "bg-green-500/10 text-green-500";
    case "nearby": return "bg-orange-500/10 text-orange-500";
    case "match": return "bg-yellow-500/10 text-yellow-500";
    default: return "bg-muted text-muted-foreground";
  }
};

export default function NotificationsPage() {
  const navigate = useNavigate();
  const [notifications, setNotifications] = useState(mockNotifications);
  const [filter, setFilter] = useState<"all" | "unread">("all");

  const filteredNotifications = filter === "unread" 
    ? notifications.filter(n => !n.read)
    : notifications;

  const unreadCount = notifications.filter(n => !n.read).length;

  const markAllRead = () => {
    setNotifications(prev => prev.map(n => ({ ...n, read: true })));
  };

  const handleNotificationAction = (notification: Notification) => {
    // Mark as read
    setNotifications(prev => 
      prev.map(n => n.id === notification.id ? { ...n, read: true } : n)
    );

    // Handle action based on type
    if (notification.action === "View Profile" && notification.user) {
      // Navigate to user profile or show profile sheet
      navigate("/profile", { state: { user: notification.user } });
    } else if (notification.action === "Say Hi" && notification.user) {
      // Navigate to chat
      navigate("/chat/" + notification.user.id, { state: { user: notification.user } });
    } else if (notification.action === "View Details") {
      // Could show a modal or navigate to details page
      alert("Moment details: " + notification.message);
    } else if (notification.action === "Complete Profile") {
      // Navigate to settings/profile completion
      navigate("/settings");
    }
  };

  return (
    <div className="min-h-screen bg-background">
      {/* Header */}
      <header className="sticky top-0 z-30 bg-background/95 backdrop-blur-lg border-b border-border/50">
        <div className="flex items-center justify-between px-4 py-3">
          <div className="flex items-center gap-3">
            <button 
              onClick={() => navigate(-1)}
              className="w-10 h-10 rounded-full bg-muted flex items-center justify-center"
            >
              <ArrowLeft className="w-5 h-5" />
            </button>
            <div>
              <h1 className="text-xl font-bold">Notifications</h1>
              {unreadCount > 0 && (
                <p className="text-xs text-muted-foreground">{unreadCount} unread</p>
              )}
            </div>
          </div>
          {unreadCount > 0 && (
            <button 
              onClick={markAllRead}
              className="text-sm text-primary font-medium"
            >
              Mark all read
            </button>
          )}
        </div>

        {/* Filter Tabs */}
        <div className="flex gap-2 px-4 pb-3">
          {(["all", "unread"] as const).map((f) => (
            <button
              key={f}
              onClick={() => setFilter(f)}
              className={cn(
                "px-4 py-1.5 rounded-full text-sm font-medium transition-colors",
                filter === f
                  ? "bg-primary text-primary-foreground"
                  : "bg-muted text-muted-foreground"
              )}
            >
              {f.charAt(0).toUpperCase() + f.slice(1)}
            </button>
          ))}
        </div>
      </header>

      {/* Notifications List */}
      <section className="pb-8">
        {filteredNotifications.length === 0 ? (
          <div className="text-center py-16">
            <div className="w-16 h-16 rounded-full bg-accent flex items-center justify-center mx-auto mb-4">
              <CheckCheck className="w-8 h-8 text-primary" />
            </div>
            <h3 className="font-semibold mb-2">All caught up!</h3>
            <p className="text-sm text-muted-foreground">
              No {filter === "unread" ? "unread " : ""}notifications
            </p>
          </div>
        ) : (
          <div className="divide-y divide-border/50">
            {filteredNotifications.map((notification) => {
              const Icon = getNotificationIcon(notification.type);
              const colorClass = getNotificationColor(notification.type);
              
              return (
                <div
                  key={notification.id}
                  className={cn(
                    "flex items-start gap-3 p-4 transition-colors",
                    !notification.read && "bg-accent/30"
                  )}
                >
                  {notification.user ? (
                    <div className="relative">
                      <Avatar className="w-12 h-12">
                        <AvatarImage src={notification.user.avatar} />
                        <AvatarFallback>
                          {notification.user.name.charAt(0)}
                        </AvatarFallback>
                      </Avatar>
                      <div className={cn(
                        "absolute -bottom-1 -right-1 w-6 h-6 rounded-full flex items-center justify-center",
                        colorClass
                      )}>
                        <Icon className="w-3 h-3" />
                      </div>
                    </div>
                  ) : (
                    <div className={cn(
                      "w-12 h-12 rounded-full flex items-center justify-center",
                      colorClass
                    )}>
                      <Icon className="w-6 h-6" />
                    </div>
                  )}
                  
                  <div className="flex-1 min-w-0">
                    <div className="flex items-center gap-2">
                      <p className="font-semibold text-sm">{notification.title}</p>
                      {!notification.read && (
                        <span className="w-2 h-2 rounded-full bg-primary" />
                      )}
                    </div>
                    <p className="text-sm text-muted-foreground mt-0.5">
                      {notification.message}
                    </p>
                    <div className="flex items-center gap-3 mt-2">
                      <span className="text-xs text-muted-foreground">
                        {notification.timestamp}
                      </span>
                      {notification.action && (
                        <Button 
                          size="sm" 
                          variant="outline" 
                          className="h-7 rounded-full text-xs"
                          onClick={() => handleNotificationAction(notification)}
                        >
                          {notification.action}
                        </Button>
                      )}
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        )}
      </section>
    </div>
  );
}
