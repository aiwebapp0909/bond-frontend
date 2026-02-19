import { useState, useEffect, useRef } from "react";
import { X, Sparkles, Mic, Send, MessageCircle, Gamepad2, Heart, BookOpen, User, PhoneCall } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import {
  Sheet,
  SheetContent,
  SheetHeader,
  SheetTitle,
} from "@/components/ui/sheet";
import { cn } from "@/lib/utils";
import { api } from "@/lib/api";

interface BondCompanionProps {
  isOpen: boolean;
  onClose: () => void;
  context?: {
    userName?: string;
    sharedInterests?: string[];
    isExclusive?: boolean;
  };
}

interface Message {
  id: string;
  type: 'user' | 'bot';
  text: string;
  timestamp: Date;
}

export function BondCompanion({ isOpen, onClose }: BondCompanionProps) {
  const [inputValue, setInputValue] = useState("");
  const [isListening, setIsListening] = useState(false);
  const [messages, setMessages] = useState<Message[]>([]);
  const [isTyping, setIsTyping] = useState(false);
  const messagesEndRef = useRef<HTMLDivElement>(null);
  const hasGreetedRef = useRef(false);
  const recognitionRef = useRef<any>(null); // Type 'any' because SpeechRecognition types might be missing

  // Scroll to bottom on new message
  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [messages, isTyping]);

  useEffect(() => {
    if (isOpen && !hasGreetedRef.current) {
      hasGreetedRef.current = true;
      setTimeout(() => {
        speakResponse("How can I help you today?");
      }, 500);
    }

    if (!isOpen) {
      hasGreetedRef.current = false;
      if (typeof window !== 'undefined' && window.speechSynthesis) {
        window.speechSynthesis.cancel();
      }
      if (isListening) stopListening();
    }
  }, [isOpen]);

  // Initialize Speech Recognition
  useEffect(() => {
    if (typeof window !== 'undefined') {
      const SpeechRecognition = (window as any).SpeechRecognition || (window as any).webkitSpeechRecognition;
      if (SpeechRecognition) {
        recognitionRef.current = new SpeechRecognition();
        recognitionRef.current.continuous = false;
        recognitionRef.current.interimResults = false;
        recognitionRef.current.lang = 'en-US';

        recognitionRef.current.onresult = (event: any) => {
          const transcript = event.results[0][0].transcript;
          setInputValue("");
          setIsListening(false);
          handleSendMessage(transcript, true); // True for voice input
        };

        recognitionRef.current.onerror = (event: any) => {
          console.error("Speech recognition error", event.error);
          setIsListening(false);
        };

        recognitionRef.current.onend = () => {
          setIsListening(false);
        };
      }
    }
  }, []);

  const startListening = () => {
    if (recognitionRef.current) {
      setIsListening(true);
      recognitionRef.current.start();
    } else {
      alert("Voice input is not supported in this browser.");
    }
  };

  const stopListening = () => {
    if (recognitionRef.current) {
      recognitionRef.current.stop();
      setIsListening(false);
    }
  };

  const speakResponse = (text: string) => {
    if (typeof window === 'undefined' || !window.speechSynthesis) return;

    window.speechSynthesis.cancel(); // Stop previous speech

    const speak = (voices: SpeechSynthesisVoice[]) => {
      const utterance = new SpeechSynthesisUtterance(text);
      // Try to find a female voice
      const femaleVoice = voices.find(v =>
        v.name.toLowerCase().includes('female') ||
        v.name.includes('Zira') ||
        v.name.includes('Samantha') ||
        v.name.includes('Google US English')
      );

      if (femaleVoice) {
        utterance.voice = femaleVoice;
      }
      utterance.rate = 1.0;
      utterance.pitch = 1.0;
      utterance.volume = 0.9;
      window.speechSynthesis.speak(utterance);
    };

    const voices = window.speechSynthesis.getVoices();
    if (voices.length > 0) {
      speak(voices);
    } else {
      window.speechSynthesis.onvoiceschanged = () => {
        const updatedVoices = window.speechSynthesis.getVoices();
        speak(updatedVoices);
      };
    }
  };

  const getAIResponse = (input: string): string => {
    const lowerInput = input.toLowerCase();

    // Serious matters / Safety
    if (lowerInput.match(/suicide|kill myself|end my life|abuse|hit me|hurt me|depressed|depression|trauma/)) {
      return "I hear that you're going through a really difficult time. While I'm here to support you, I'm an AI and not a professional counselor. For serious matters like this, please reach out to a professional who can provide the help you deserve. You are valuable and loved. Would you like me to provide contact information for professional support services?";
    }

    // Quick Action: Ice Breakers
    if (lowerInput.includes("ice breaker") || lowerInput.includes("starter")) {
      const ideas = [
        "Ask them: 'If you could have dinner with any biblical figure, who would it be and why?'",
        "Try this: 'What's the most adventurous thing you've ever done?'",
        "Ask: 'What's a book or movie that significantly changed your perspective?'",
        "Fun one: 'If you could instantly master any skill, what would it be?'"
      ];
      return ideas[Math.floor(Math.random() * ideas.length)];
    }

    // Quick Action: Date Ideas
    if (lowerInput.includes("date game") || lowerInput.includes("date idea")) {
      return "How about a 'Progressive Dinner'? Have appetizers at one place, main course at another, and dessert at a third! It keeps things moving and fun. Or, try a volunteer date at a local food bank - serving together builds a great bond.";
    }

    // Quick Action: Connection Tips
    if (lowerInput.includes("connection tips") || lowerInput.includes("advice")) {
      return "Remember, active listening is key. James 1:19 says 'Everyone should be quick to listen, slow to speak'. Try to truly understand their perspective before responding. Vulnerability builds trust, so don't be afraid to share your true self.";
    }

    // Quick Action: Topics
    if (lowerInput.includes("topic") || lowerInput.includes("talk about")) {
      return "Here are some deep topics: 1. Spiritual goals for the next year. 2. Childhood memories that shaped who you are. 3. What does a 'perfect day' look like to you? 4. How do you like to be supported when you're stressed?";
    }

    // General Chat - Dating & Relationships
    if (lowerInput.match(/love|relationship|married|dating|partner/)) {
      return "Relationships are a journey of growth. Focus on shared values and mutual respect. 'Love is patient, love is kind.' (1 Corinthians 13:4). What specific aspect of your relationship is on your mind?";
    }

    if (lowerInput.match(/fight|argue|conflict|mad/)) {
      return "Conflict is natural, but how we handle it matters. Ephesians 4:26 says 'Do not let the sun go down on your anger'. Try to express your feelings using 'I' statements and focus on the problem, not the person.";
    }

    if (lowerInput.match(/lonely|alone|single/)) {
      return "It's okay to feel lonely sometimes. Remember that this season of singleness can be a time of immense growth and deepening your relationship with God. You are never truly alone.";
    }

    // Default Fallback
    return "I'm listening. I can help with relationship advice, date ideas, or conversation starters based on Christian values. How can I support your connection journey today?";
  };

  const handleSendMessage = async (text: string, isVoice: boolean = false) => {
    if (!text.trim()) return;

    // Add user message
    const newMessage: Message = {
      id: Date.now().toString(),
      type: 'user',
      text: text,
      timestamp: new Date()
    };

    setMessages(prev => [...prev, newMessage]);
    setInputValue("");
    setIsTyping(true);

    try {
      // 1. Safety Check (client-side)
      const safetyResponse = getAIResponse(text);
      if (safetyResponse.includes("professional support")) {
        const botMessage: Message = {
          id: (Date.now() + 1).toString(),
          type: 'bot',
          text: safetyResponse,
          timestamp: new Date()
        };
        setMessages(prev => [...prev, botMessage]);
        setIsTyping(false);
        if (isVoice) speakResponse(safetyResponse);
        return;
      }

      // 2. Call Backend AI
      const response = await api.post("/companion/chat", {
        message: text,
        history: messages
      });

      const botMessage: Message = {
        id: (Date.now() + 1).toString(),
        type: 'bot',
        text: response.text,
        timestamp: new Date()
      };

      setMessages(prev => [...prev, botMessage]);
      setIsTyping(false);

      if (isVoice) {
        speakResponse(response.text);
      }
    } catch (error) {
      console.error("AI Error:", error);
      const fallbackMsg = "I'm having trouble connecting right now, but I'm still here for you. How else can I help?";
      const botMessage: Message = {
        id: (Date.now() + 1).toString(),
        type: 'bot',
        text: fallbackMsg,
        timestamp: new Date()
      };
      setMessages(prev => [...prev, botMessage]);
      setIsTyping(false);
    }
  };

  const handleQuickAction = (label: string) => {
    handleSendMessage(label, false); // Quick actions treated as text clicks
  };

  const quickActions = [
    { icon: MessageCircle, label: "Ice Breaker" },
    { icon: Gamepad2, label: "Date Game" },
    { icon: Heart, label: "Connection Tips" },
    { icon: BookOpen, label: "Conversation Topics" },
  ];

  return (
    <Sheet open={isOpen} onOpenChange={(open) => !open && onClose()}>
      <SheetContent side="bottom" className="h-[85vh] rounded-t-[2rem] p-0 flex flex-col bg-background/95 backdrop-blur-xl border-t border-border/50 transition-all duration-300">

        {/* Header */}
        <SheetHeader className="px-6 py-4 border-b border-border/40 shrink-0">
          <div className="flex items-center gap-4">
            <div className="w-10 h-10 rounded-full bg-gradient-to-br from-rose-400 to-orange-400 flex items-center justify-center p-0.5 shrink-0 shadow-lg shadow-rose-200/50 dark:shadow-rose-900/20">
              <div className="w-full h-full rounded-full bg-white/20 flex items-center justify-center backdrop-blur-sm">
                <Sparkles className="w-5 h-5 text-white" />
              </div>
            </div>
            <div className="flex-1 text-left">
              <SheetTitle className="text-lg font-bold">Bond Companion</SheetTitle>
              <p className="text-xs text-muted-foreground font-medium flex items-center gap-1">
                AI Relationship Coach <span className="w-1.5 h-1.5 rounded-full bg-green-500 animate-pulse" />
              </p>
            </div>
            <button
              onClick={onClose}
              className="w-8 h-8 rounded-full bg-muted/50 hover:bg-muted/80 flex items-center justify-center transition-colors"
            >
              <X className="w-4 h-4 text-foreground/60" />
            </button>
          </div>
        </SheetHeader>

        {/* Content Area */}
        <div className="flex-1 overflow-y-auto w-full px-6 py-4 space-y-6">

          {/* Default Welcome State */}
          {messages.length === 0 && (
            <div className="space-y-8 mt-4">
              {/* Quick Actions */}
              <div className="space-y-3">
                <p className="text-xs font-semibold text-muted-foreground ml-1 uppercase tracking-wider">Start a conversation</p>
                <div className="grid grid-cols-2 gap-3">
                  {quickActions.map((action, idx) => (
                    <button
                      key={idx}
                      onClick={() => handleQuickAction(action.label)}
                      className="flex items-center gap-3 p-3 rounded-2xl bg-muted/30 hover:bg-rose-50 dark:hover:bg-rose-900/20 border border-transparent hover:border-rose-200/50 transition-all text-left group"
                    >
                      <div className="w-8 h-8 rounded-full bg-rose-100 dark:bg-rose-900/40 flex items-center justify-center shrink-0">
                        <action.icon className="w-4 h-4 text-rose-500 dark:text-rose-400" />
                      </div>
                      <span className="text-sm font-medium text-foreground/80 group-hover:text-rose-600 dark:group-hover:text-rose-300">{action.label}</span>
                    </button>
                  ))}
                </div>
              </div>

              {/* Intro Message */}
              <div className="flex gap-4 animate-in fade-in slide-in-from-bottom-4 duration-500">
                <div className="w-8 h-8 rounded-full bg-gradient-to-br from-rose-400 to-orange-400 flex items-center justify-center shrink-0 mt-1 shadow-sm">
                  <Sparkles className="w-4 h-4 text-white" />
                </div>
                <div className="flex-1 p-4 rounded-2xl rounded-tl-none bg-muted/50 text-sm leading-relaxed border border-border/50">
                  <span className="font-semibold block mb-1">Welcome to Bond Companion! 💝</span>
                  I'm here to help you build meaningful connections. Whether you need ice-breakers, date ideas, relationship advice, or just someone to talk to — I'm here for you. How can I help today?
                </div>
              </div>
            </div>
          )}

          {/* Chat Messages */}
          <div className="space-y-6">
            {messages.map((msg) => (
              <div
                key={msg.id}
                className={cn(
                  "flex gap-4 animate-in fade-in slide-in-from-bottom-2",
                  msg.type === 'user' ? "flex-row-reverse" : ""
                )}
              >
                {msg.type === 'bot' ? (
                  <div className="w-8 h-8 rounded-full bg-gradient-to-br from-rose-400 to-orange-400 flex items-center justify-center shrink-0 mt-1 shadow-sm">
                    <Sparkles className="w-4 h-4 text-white" />
                  </div>
                ) : (
                  <div className="w-8 h-8 rounded-full bg-primary flex items-center justify-center shrink-0 mt-1 shadow-sm">
                    <User className="w-4 h-4 text-white" />
                  </div>
                )}

                <div className={cn(
                  "flex-1 p-4 rounded-2xl text-sm leading-relaxed max-w-[85%]",
                  msg.type === 'bot'
                    ? "rounded-tl-none bg-muted/50 border border-border/50"
                    : "rounded-tr-none bg-primary text-primary-foreground shadow-md"
                )}>
                  {msg.text}
                  {msg.text.includes("professional support") && (
                    <div className="mt-3 pt-3 border-t border-rose-200 dark:border-rose-900/50">
                      <Button
                        variant="destructive"
                        size="sm"
                        className="w-full gap-2 rounded-full"
                        onClick={() => window.open("https://988lifeline.org/", "_blank")}
                      >
                        <PhoneCall className="w-3 h-3" />
                        Get Professional Help
                      </Button>
                    </div>
                  )}
                </div>
              </div>
            ))}

            {isTyping && (
              <div className="flex gap-4 animate-in fade-in">
                <div className="w-8 h-8 rounded-full bg-gradient-to-br from-rose-400 to-orange-400 flex items-center justify-center shrink-0 mt-1 shadow-sm opacity-50">
                  <Sparkles className="w-4 h-4 text-white" />
                </div>
                <div className="p-4 rounded-2xl rounded-tl-none bg-muted/30 border border-border/30">
                  <div className="flex gap-1.5">
                    <span className="w-1.5 h-1.5 rounded-full bg-foreground/40 animate-bounce [animation-delay:-0.3s]" />
                    <span className="w-1.5 h-1.5 rounded-full bg-foreground/40 animate-bounce [animation-delay:-0.15s]" />
                    <span className="w-1.5 h-1.5 rounded-full bg-foreground/40 animate-bounce" />
                  </div>
                </div>
              </div>
            )}
            <div ref={messagesEndRef} />
          </div>
        </div>

        {/* Footer Input Area */}
        <div className="p-4 bg-background/80 backdrop-blur-md border-t border-border/40 shrink-0 z-10">
          <div className="flex items-end gap-3 max-w-2xl mx-auto w-full">
            <Button
              variant="outline"
              size="icon"
              className={cn(
                "w-12 h-12 rounded-full border-border/50 bg-background hover:bg-accent transition-all duration-300 shrink-0",
                isListening && "border-rose-500 text-rose-500 animate-pulse bg-rose-50 dark:bg-rose-900/20"
              )}
              onClick={isListening ? stopListening : startListening}
            >
              <Mic className="w-5 h-5" />
            </Button>

            <div className="flex-1 relative">
              <Input
                value={inputValue}
                onChange={(e) => setInputValue(e.target.value)}
                onKeyDown={(e) => e.key === 'Enter' && handleSendMessage(inputValue)}
                placeholder={isListening ? "Listening..." : "Ask me anything..."}
                className="h-12 rounded-full pl-6 pr-4 bg-muted/30 border-border/50 focus-visible:ring-rose-400/30"
              />
            </div>

            <Button
              size="icon"
              onClick={() => handleSendMessage(inputValue)}
              disabled={!inputValue.trim()}
              className="w-12 h-12 rounded-full bg-rose-500 hover:bg-rose-600 text-white shadow-lg shadow-rose-500/20 disabled:opacity-50 disabled:shadow-none transition-all"
            >
              <Send className="w-5 h-5 ml-0.5" />
            </Button>
          </div>

          <p className="text-[10px] text-center text-muted-foreground/60 mt-4 font-medium">
            Guidance based on Christian values • Always confidential
          </p>
        </div>

      </SheetContent>
    </Sheet>
  );
}