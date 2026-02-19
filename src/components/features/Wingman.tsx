import { useState } from "react";
import { X, Sparkles, Heart, Copy, RefreshCw, Check } from "lucide-react";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";
import { mockWingmanNudges, type WingmanNudge } from "@/data/mockData";

interface WingmanProps {
    onClose?: () => void;
    className?: string;
    onAction?: (action: string, nudge?: WingmanNudge) => void;
}

export function Wingman({ onClose, className, onAction }: WingmanProps) {
    const [currentIndex, setCurrentIndex] = useState(0);
    const [view, setView] = useState<'list' | 'icebreaker'>('list');
    const [copied, setCopied] = useState(false);
    const [isRegenerating, setIsRegenerating] = useState(false);

    // Nudge and Ice Breaker content
    const nudge = mockWingmanNudges[currentIndex];
    const [currentIceBreaker, setCurrentIceBreaker] = useState("");

    const handleNext = () => {
        setCurrentIndex((prev) => (prev + 1) % mockWingmanNudges.length);
        setView('list'); // Reset view on next
    };

    const handleMainAction = () => {
        if (nudge.type === 'ice-breaker' && nudge.metadata?.iceBreaker) {
            setCurrentIceBreaker(nudge.metadata.iceBreaker);
            setView('icebreaker');
        } else {
            onAction?.(nudge.action || "", nudge);
        }
    };

    const handleCopy = async () => {
        try {
            await navigator.clipboard.writeText(currentIceBreaker);
            setCopied(true);
            setTimeout(() => setCopied(false), 2000);
        } catch (err) {
            console.error('Failed to copy', err);
        }
    };

    const handleRegenerate = () => {
        setIsRegenerating(true);
        // Simulate API call
        setTimeout(() => {
            const alts = [
                "I see you're into photography! Have you ever tried capturing the city lights at night?",
                "What's the one photo you've taken that means the most to you?",
                "If we went on a photo walk, where would you want to go first?"
            ];
            setCurrentIceBreaker(alts[Math.floor(Math.random() * alts.length)]);
            setIsRegenerating(false);
        }, 1000);
    };

    if (!nudge) return null;

    // View: Perfect Ice Breaker
    if (view === 'icebreaker') {
        return (
            <div className={cn("relative w-[340px] rounded-3xl bg-[#bd3e55] text-white shadow-xl overflow-hidden font-sans animate-in zoom-in-95 duration-300", className)}>
                {/* Header */}
                <div className="flex justify-end p-4">
                    <button
                        onClick={() => setView('list')}
                        className="w-8 h-8 rounded-full bg-white/10 flex items-center justify-center hover:bg-white/20 transition-colors"
                    >
                        <X className="w-4 h-4 text-white" />
                    </button>
                </div>

                <div className="px-6 pb-8 text-center">
                    <h3 className="text-xl font-bold mb-6">Perfect Ice Breaker!</h3>

                    <div className="bg-white/10 rounded-2xl p-6 mb-6 text-left border border-white/10 backdrop-blur-sm relative">
                        <p className="text-lg leading-relaxed font-medium text-white/95">
                            {currentIceBreaker}
                        </p>
                    </div>

                    <div className="space-y-3">
                        <Button
                            onClick={handleCopy}
                            className="w-full bg-white text-[#bd3e55] hover:bg-white/90 h-12 rounded-2xl font-bold text-base shadow-lg transition-all active:scale-95"
                        >
                            {copied ? (
                                <>
                                    <Check className="w-5 h-5 mr-2" />
                                    Copied!
                                </>
                            ) : (
                                <>
                                    <Copy className="w-5 h-5 mr-2" />
                                    Copy to Clipboard
                                </>
                            )}
                        </Button>

                        <Button
                            onClick={handleRegenerate}
                            disabled={isRegenerating}
                            variant="outline"
                            className="w-full bg-transparent border-white/30 text-white hover:bg-white/10 h-12 rounded-2xl font-medium"
                        >
                            <RefreshCw className={cn("w-5 h-5 mr-2", isRegenerating && "animate-spin")} />
                            {isRegenerating ? "Regenerating..." : "Regenerate"}
                        </Button>
                    </div>
                </div>
            </div>
        );
    }

    // View: List (Default)
    return (
        <div className={cn("relative w-[340px] rounded-3xl bg-white/80 dark:bg-zinc-900/80 backdrop-blur-xl shadow-xl border border-white/20 dark:border-zinc-800/50 overflow-hidden font-sans", className)}>
            {/* Header */}
            <div className="flex items-center gap-3 p-4 pb-2">
                <div className="w-10 h-10 rounded-full bg-rose-100 dark:bg-rose-900/30 flex items-center justify-center shrink-0">
                    <Sparkles className="w-5 h-5 text-rose-500" />
                </div>
                <div className="flex-1">
                    <h3 className="font-bold text-gray-900 dark:text-gray-100 text-sm">Wingman</h3>
                    <p className="text-xs text-muted-foreground">Here to help you connect</p>
                </div>
                {onClose && (
                    <button
                        onClick={onClose}
                        className="text-muted-foreground hover:text-foreground transition-colors"
                    >
                        <X className="w-4 h-4" />
                    </button>
                )}
            </div>

            <div className="px-4 pb-4">
                {/* Content Box */}
                <div className="mt-2 bg-white/50 dark:bg-black/20 rounded-2xl p-4 border border-white/40 dark:border-white/5 shadow-sm">
                    <div className="flex gap-3 mb-3">
                        <div className="w-8 h-8 rounded-full bg-rose-100 dark:bg-rose-900/30 flex items-center justify-center shrink-0 mt-0.5">
                            <Heart className="w-4 h-4 text-rose-500" />
                        </div>
                        <p className="text-sm text-foreground/90 leading-relaxed">
                            {nudge.message}
                        </p>
                    </div>

                    {nudge.targetUser && (
                        <div className="flex items-center gap-3 p-3 rounded-xl bg-black/5 dark:bg-white/5 mt-3 mb-4">
                            <Avatar className="w-10 h-10 border border-white/20">
                                <AvatarImage src={nudge.targetUser.avatar} />
                                <AvatarFallback>{nudge.targetUser.name[0]}</AvatarFallback>
                            </Avatar>
                            <div>
                                <p className="text-sm font-semibold">{nudge.targetUser.name}</p>
                                <p className="text-xs text-muted-foreground">{nudge.targetUser.distance} away</p>
                            </div>
                        </div>
                    )}

                    <Button
                        onClick={handleMainAction}
                        className="w-full bg-gradient-to-r from-rose-500 to-pink-600 hover:from-rose-600 hover:to-pink-700 text-white shadow-lg shadow-rose-500/20 rounded-xl h-10 font-medium text-sm"
                    >
                        {nudge.targetUser && nudge.type !== 'ice-breaker' ? `Say hi to ${nudge.targetUser.name.split(' ')[0]}` : nudge.action}
                        <span className="ml-1">›</span>
                    </Button>
                </div>

                {/* Footer */}
                <div className="flex items-center justify-between mt-3 px-1">
                    <button
                        onClick={handleNext}
                        className="text-xs text-muted-foreground hover:text-foreground transition-colors flex items-center gap-1 font-medium"
                    >
                        Show me another tip <span className="text-lg leading-3">›</span>
                    </button>
                    <div className="flex gap-1.5">
                        {mockWingmanNudges.map((_, idx) => (
                            <div
                                key={idx}
                                className={cn(
                                    "w-1.5 h-1.5 rounded-full transition-colors",
                                    idx === currentIndex ? "bg-rose-500" : "bg-muted-foreground/30"
                                )}
                            />
                        ))}
                    </div>
                </div>
            </div>
        </div>
    );
}
