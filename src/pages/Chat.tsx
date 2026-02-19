import { useState, useEffect, useRef } from "react";
import { useNavigate, useLocation } from "react-router-dom";
import { ArrowLeft, Send, Phone, Video, MoreVertical, Paperclip, Smile, X, PhoneOff, Mic, MicOff, Volume2, VolumeX } from "lucide-react";
import { Avatar, AvatarImage, AvatarFallback } from "@/components/ui/avatar";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { cn } from "@/lib/utils";
import {
  Sheet,
  SheetContent,
  SheetHeader,
  SheetTitle,
} from "@/components/ui/sheet";
import type { User } from "@/data/mockData";

interface Message {
  id: string;
  sender: "user" | "other";
  content: string;
  timestamp: Date;
  type: "text" | "image" | "moment";
}

interface ChatUser {
  id: string;
  name: string;
  avatar: string;
  bio?: string;
  isOnline?: boolean;
  lastSeen?: string;
}

export default function ChatPage() {
  const navigate = useNavigate();
  const location = useLocation();
  const messagesEndRef = useRef<HTMLDivElement>(null);
  const [messages, setMessages] = useState<Message[]>([]);
  const [inputValue, setInputValue] = useState("");
  const [chatUser, setChatUser] = useState<ChatUser | null>(null);
  const [audioCallActive, setAudioCallActive] = useState(false);
  const [videoCallActive, setVideoCallActive] = useState(false);
  const [callDuration, setCallDuration] = useState(0);
  const [isMuted, setIsMuted] = useState(false);
  const [settingsOpen, setSettingsOpen] = useState(false);

  // Get user from state or mock data
  useEffect(() => {
    const user = location.state?.user as ChatUser | undefined;
    if (user) {
      setChatUser(user);

      const initialMsg = location.state?.initialMessage;
      const initialMessages: Message[] = [
        {
          id: "1",
          sender: "other",
          content: `Hey! 👋 I'd love to connect with you!`,
          timestamp: new Date(Date.now() - 60000),
          type: "text"
        },
        {
          id: "2",
          sender: "other",
          content: "Should we grab coffee this weekend?",
          timestamp: new Date(Date.now() - 30000),
          type: "text"
        }
      ];

      if (initialMsg) {
        initialMessages.push({
          id: Date.now().toString(),
          sender: "user",
          content: initialMsg,
          timestamp: new Date(),
          type: "text"
        });

        // Trigger generic response for the "Hi"
        setTimeout(() => {
          setMessages(prev => [...prev, {
            id: (Date.now() + 100).toString(),
            sender: "other",
            content: "Hi there! nice to meet you!",
            timestamp: new Date(),
            type: "text"
          }]);
        }, 1500);
      }

      setMessages(initialMessages);
    } else {
      navigate("/feed");
    }
  }, [location, navigate]);

  useEffect(() => {
    scrollToBottom();
  }, [messages]);

  useEffect(() => {
    let interval: NodeJS.Timeout;
    if (audioCallActive || videoCallActive) {
      interval = setInterval(() => {
        setCallDuration(prev => prev + 1);
      }, 1000);
    }
    return () => clearInterval(interval);
  }, [audioCallActive, videoCallActive]);

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
  };

  const formatCallDuration = (seconds: number) => {
    const mins = Math.floor(seconds / 60);
    const secs = seconds % 60;
    return `${mins.toString().padStart(2, "0")}:${secs.toString().padStart(2, "0")}`;
  };

  const handleStartAudioCall = () => {
    setAudioCallActive(true);
    setCallDuration(0);
  };

  const handleStartVideoCall = () => {
    setVideoCallActive(true);
    setCallDuration(0);
  };

  const handleEndCall = () => {
    setAudioCallActive(false);
    setVideoCallActive(false);
    setCallDuration(0);
  };

  const handleSendMessage = () => {
    if (!inputValue.trim()) return;

    const newMessage: Message = {
      id: Date.now().toString(),
      sender: "user",
      content: inputValue,
      timestamp: new Date(),
      type: "text"
    };

    setMessages(prev => [...prev, newMessage]);
    setInputValue("");

    // Simulate a response
    setTimeout(() => {
      const responses = [
        "That sounds amazing! 😊",
        "Let me check my calendar",
        "I'm excited to meet you!",
        "What time works for you?",
        "You seem really cool",
        "Tell me more about yourself",
      ];
      const randomResponse = responses[Math.floor(Math.random() * responses.length)];
      setMessages(prev => [...prev, {
        id: (Date.now() + 1).toString(),
        sender: "other",
        content: randomResponse,
        timestamp: new Date(),
        type: "text"
      }]);
    }, 1000);
  };

  if (!chatUser) return null;

  return (
    <div className="min-h-screen bg-background flex flex-col">
      {/* Header */}
      <header className="sticky top-0 z-30 bg-background/95 backdrop-blur-lg border-b border-border/50">
        <div className="flex items-center justify-between px-4 py-3">
          <div className="flex items-center gap-3">
            <button
              onClick={() => navigate(-1)}
              className="w-10 h-10 rounded-full bg-muted flex items-center justify-center hover:bg-muted/80 transition-colors"
            >
              <ArrowLeft className="w-5 h-5" />
            </button>
            <div className="flex items-center gap-3">
              <Avatar className="w-10 h-10">
                <AvatarImage src={chatUser.avatar} />
                <AvatarFallback>{chatUser.name.charAt(0)}</AvatarFallback>
              </Avatar>
              <div className="flex-1">
                <p className="font-semibold text-sm">{chatUser.name}</p>
                <p className="text-xs text-muted-foreground">
                  {chatUser.isOnline ? "Active now" : chatUser.lastSeen || "Active 2h ago"}
                </p>
              </div>
            </div>
          </div>
          <div className="flex items-center gap-2">
            <button
              onClick={handleStartAudioCall}
              className="w-10 h-10 rounded-full bg-muted flex items-center justify-center hover:bg-muted/80 transition-colors"
            >
              <Phone className="w-5 h-5" />
            </button>
            <button
              onClick={handleStartVideoCall}
              className="w-10 h-10 rounded-full bg-muted flex items-center justify-center hover:bg-muted/80 transition-colors"
            >
              <Video className="w-5 h-5" />
            </button>
            <button
              onClick={() => setSettingsOpen(true)}
              className="w-10 h-10 rounded-full bg-muted flex items-center justify-center hover:bg-muted/80 transition-colors"
            >
              <MoreVertical className="w-5 h-5" />
            </button>
          </div>
        </div>
      </header>

      {/* Messages */}
      <div className="flex-1 overflow-y-auto p-4 space-y-4">
        {messages.length === 0 ? (
          <div className="flex flex-col items-center justify-center h-full text-center">
            <Avatar className="w-16 h-16 mb-4">
              <AvatarImage src={chatUser.avatar} />
              <AvatarFallback>{chatUser.name.charAt(0)}</AvatarFallback>
            </Avatar>
            <h2 className="text-lg font-semibold mb-2">Start a conversation</h2>
            <p className="text-muted-foreground text-sm max-w-xs">
              Break the ice and say hello to {chatUser.name}
            </p>
          </div>
        ) : (
          <>
            {messages.map((message) => (
              <div
                key={message.id}
                className={cn(
                  "flex gap-2",
                  message.sender === "user" && "justify-end"
                )}
              >
                {message.sender === "other" && (
                  <Avatar className="w-8 h-8 shrink-0">
                    <AvatarImage src={chatUser.avatar} />
                    <AvatarFallback>{chatUser.name.charAt(0)}</AvatarFallback>
                  </Avatar>
                )}
                <div
                  className={cn(
                    "max-w-[70%] px-4 py-2 rounded-2xl",
                    message.sender === "user"
                      ? "bg-primary text-primary-foreground rounded-br-none"
                      : "bg-muted rounded-bl-none"
                  )}
                >
                  <p className="text-sm break-words">{message.content}</p>
                  <p className={cn(
                    "text-xs mt-1",
                    message.sender === "user"
                      ? "text-primary-foreground/70"
                      : "text-muted-foreground"
                  )}>
                    {message.timestamp.toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" })}
                  </p>
                </div>
              </div>
            ))}
            <div ref={messagesEndRef} />
          </>
        )}
      </div>

      {/* Input Area */}
      <div className="sticky bottom-0 p-4 bg-background border-t border-border/50">
        <div className="flex gap-2 items-end">
          <button className="w-10 h-10 rounded-full bg-muted flex items-center justify-center hover:bg-muted/80 transition-colors shrink-0">
            <Paperclip className="w-5 h-5" />
          </button>
          <div className="flex-1 flex items-center gap-2 px-4 py-2 rounded-full bg-muted/50 border border-border">
            <Input
              type="text"
              placeholder="Message..."
              value={inputValue}
              onChange={(e) => setInputValue(e.target.value)}
              onKeyPress={(e) => e.key === "Enter" && handleSendMessage()}
              className="bg-transparent border-0 focus-visible:ring-0 p-0 text-sm"
            />
            <button className="w-6 h-6 flex items-center justify-center text-muted-foreground hover:text-foreground transition-colors">
              <Smile className="w-5 h-5" />
            </button>
          </div>
          <Button
            onClick={handleSendMessage}
            disabled={!inputValue.trim()}
            className="w-10 h-10 rounded-full p-0 shrink-0"
          >
            <Send className="w-5 h-5" />
          </Button>
        </div>
      </div>

      {/* Audio Call Modal */}
      {audioCallActive && (
        <div className="fixed inset-0 z-50 bg-black/80 flex items-center justify-center">
          <div className="bg-card rounded-3xl p-8 max-w-sm w-full mx-4 text-center">
            <div className="flex justify-center mb-6">
              <Avatar className="w-24 h-24 border-4 border-primary">
                <AvatarImage src={chatUser?.avatar} />
                <AvatarFallback>{chatUser?.name.charAt(0)}</AvatarFallback>
              </Avatar>
            </div>
            <h2 className="text-2xl font-bold mb-2">{chatUser?.name}</h2>
            <p className="text-muted-foreground mb-8 font-mono text-lg">{formatCallDuration(callDuration)}</p>
            <p className="text-sm text-muted-foreground mb-8">Audio Call</p>

            <div className="flex gap-3 justify-center mb-6">
              <button
                onClick={() => setIsMuted(!isMuted)}
                className={cn(
                  "w-14 h-14 rounded-full flex items-center justify-center transition-all",
                  isMuted ? "bg-destructive/20 text-destructive" : "bg-primary/20 text-primary"
                )}
              >
                {isMuted ? <MicOff className="w-6 h-6" /> : <Mic className="w-6 h-6" />}
              </button>
              <button
                onClick={() => setAudioCallActive(false)}
                className="w-14 h-14 rounded-full bg-destructive text-destructive-foreground flex items-center justify-center hover:bg-destructive/90 transition-colors"
              >
                <PhoneOff className="w-6 h-6" />
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Video Call Modal */}
      {videoCallActive && (
        <div className="fixed inset-0 z-50 bg-black flex items-center justify-center">
          <div className="relative w-full h-full flex flex-col">
            {/* Remote Video */}
            <div className="flex-1 bg-black relative overflow-hidden">
              <img
                src={chatUser?.avatar}
                alt={chatUser?.name}
                className="w-full h-full object-cover blur-sm"
              />
              <div className="absolute inset-0 flex items-center justify-center">
                <Avatar className="w-40 h-40 border-4 border-primary">
                  <AvatarImage src={chatUser?.avatar} />
                  <AvatarFallback className="text-6xl">{chatUser?.name.charAt(0)}</AvatarFallback>
                </Avatar>
              </div>

              {/* Call Info */}
              <div className="absolute top-6 left-6 text-white">
                <p className="text-sm font-semibold mb-1">{chatUser?.name}</p>
                <p className="text-xs text-white/70 font-mono">{formatCallDuration(callDuration)}</p>
              </div>

              {/* Local Video Preview */}
              <div className="absolute bottom-4 right-4 w-24 h-32 bg-muted rounded-lg border-2 border-primary/50 overflow-hidden">
                <div className="w-full h-full flex items-center justify-center bg-primary/10">
                  <p className="text-xs text-muted-foreground text-center">You</p>
                </div>
              </div>
            </div>

            {/* Controls */}
            <div className="bg-black/80 backdrop-blur px-6 py-4 flex gap-3 justify-center">
              <button
                onClick={() => setIsMuted(!isMuted)}
                className={cn(
                  "w-14 h-14 rounded-full flex items-center justify-center transition-all",
                  isMuted ? "bg-destructive/20 text-destructive" : "bg-primary/20 text-primary"
                )}
              >
                {isMuted ? <MicOff className="w-6 h-6" /> : <Mic className="w-6 h-6" />}
              </button>
              <button
                onClick={handleEndCall}
                className="w-14 h-14 rounded-full bg-destructive text-destructive-foreground flex items-center justify-center hover:bg-destructive/90 transition-colors"
              >
                <PhoneOff className="w-6 h-6" />
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Settings Sheet */}
      <Sheet open={settingsOpen} onOpenChange={setSettingsOpen}>
        <SheetContent side="bottom" className="rounded-t-3xl">
          <SheetHeader>
            <SheetTitle>Chat Settings</SheetTitle>
          </SheetHeader>
          <div className="space-y-4 mt-6">
            <button className="w-full p-4 rounded-xl bg-muted/50 hover:bg-muted transition-colors text-left font-medium text-sm">
              📞 Clear chat history
            </button>
            <button className="w-full p-4 rounded-xl bg-muted/50 hover:bg-muted transition-colors text-left font-medium text-sm">
              🔔 Mute notifications
            </button>
            <button className="w-full p-4 rounded-xl bg-muted/50 hover:bg-muted transition-colors text-left font-medium text-sm">
              📍 Share location
            </button>
            <button className="w-full p-4 rounded-xl bg-muted/50 hover:bg-muted transition-colors text-left font-medium text-sm">
              ⭐ Block user
            </button>
            <button className="w-full p-4 rounded-xl bg-destructive/10 hover:bg-destructive/20 transition-colors text-left font-medium text-sm text-destructive">
              🚫 Report user
            </button>
          </div>
        </SheetContent>
      </Sheet>
    </div>
  );
}
