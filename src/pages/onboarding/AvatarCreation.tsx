import { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import { ArrowLeft, Sparkles, RefreshCw, Check } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Avatar, AvatarImage, AvatarFallback } from "@/components/ui/avatar";
import { toast } from "sonner";
import { cn } from "@/lib/utils";

export default function AvatarCreationPage() {
    const navigate = useNavigate();
    const [isGenerating, setIsGenerating] = useState(true);
    const [avatarUrl, setAvatarUrl] = useState<string | null>(null);
    const [realPhoto, setRealPhoto] = useState<string | null>(null);

    useEffect(() => {
        // Load the verification photo to "base" the avatar on
        const photo = localStorage.getItem("user_verification_photo");
        setRealPhoto(photo);

        // Simulate AI generation
        const timer = setTimeout(() => {
            setIsGenerating(false);
            // For now, use a random nice avatar as the "generated" one
            setAvatarUrl("https://api.dicebear.com/7.x/avataaars/svg?seed=Felix&backgroundColor=b6e3f4");
            toast.success("AI Avatar generated from your selfie!");
        }, 3000);

        return () => clearTimeout(timer);
    }, []);

    const handleRegenerate = () => {
        setIsGenerating(true);
        setTimeout(() => {
            setIsGenerating(false);
            // Generate a new random seed
            const seed = Math.random().toString(36).substring(7);
            setAvatarUrl(`https://api.dicebear.com/7.x/avataaars/svg?seed=${seed}&backgroundColor=c0aede`);
        }, 2000);
    };

    const handleConfirm = () => {
        // Save this avatar as the user's profile picture
        if (avatarUrl) {
            // In a real app we'd save to backend. Here we mock it.
            // We'll pass it back to profile setup by just navigating back and letting it read from local storage or context?
            // Actually simplest is to navigate back to ProfileSetup and pass state if possible, but the user is "prompted to a page". 
            // Maybe this flow replaces the manual avatar upload?
            // Let's assume on confirmation we go back to ProfileSetup or just finish this step.
            // The prompt said: "when user clicks generic... prompted to create AI avatar".
            // It's likely an intermediate step.

            // Let's save to a temp storage
            localStorage.setItem("user_generated_avatar", avatarUrl);
            navigate("/onboarding/profile", { state: { privacyModeEnabled: true, avatar: avatarUrl } });
        }
    };

    return (
        <div className="min-h-screen bg-background flex flex-col">
            {/* Header */}
            <div className="flex items-center px-4 py-4">
                <button
                    onClick={() => navigate("/onboarding/profile")}
                    className="w-10 h-10 rounded-full bg-muted flex items-center justify-center hover:bg-muted/80 transition-colors"
                >
                    <ArrowLeft className="w-5 h-5" />
                </button>
                <div className="flex-1 text-center">
                    <span className="text-sm text-muted-foreground">AI Avatar Config</span>
                </div>
                <div className="w-10" />
            </div>

            <div className="flex-1 px-6 flex flex-col items-center justify-center -mt-10">
                <div className="relative mb-8">
                    {/* Morphing effect container */}
                    <div className="w-64 h-64 rounded-full relative">
                        {isGenerating ? (
                            <>
                                <div className="absolute inset-0 rounded-full bg-gradient-to-tr from-primary via-purple-500 to-blue-500 animate-spin blur-xl opacity-70" />
                                <div className="absolute inset-2 rounded-full bg-background flex items-center justify-center overflow-hidden z-10">
                                    {/* Flashing between real photo and wireframe/loading */}
                                    {realPhoto && (
                                        <img src={realPhoto} className="w-full h-full object-cover opacity-50 animate-pulse" alt="Source" />
                                    )}
                                    <Sparkles className="absolute w-12 h-12 text-primary animate-bounce" />
                                </div>
                            </>
                        ) : (
                            <div className="relative group">
                                <div className="absolute -inset-1 bg-gradient-to-br from-primary to-accent rounded-full opacity-75 blur-sm" />
                                <Avatar className="w-64 h-64 border-4 border-background relative z-10">
                                    <AvatarImage src={avatarUrl || ""} />
                                    <AvatarFallback>AI</AvatarFallback>
                                </Avatar>

                                <div className="absolute bottom-4 right-4 z-20 bg-background rounded-full p-2 shadow-lg border border-border">
                                    <Sparkles className="w-6 h-6 text-yellow-500 fill-yellow-500" />
                                </div>
                            </div>
                        )}
                    </div>
                </div>

                <h1 className="text-3xl font-bold mb-2 text-center">
                    {isGenerating ? "Analyzing Features..." : "Your AI Persona"}
                </h1>
                <p className="text-center text-muted-foreground w-full max-w-xs mb-10">
                    {isGenerating
                        ? "Our AI is creating a privacy-friendly avatar based on your facial structure."
                        : "This unique avatar maintains your likeness while protecting your actual identity."}
                </p>

                {/* Controls */}
                <div className="w-full max-w-sm space-y-4">
                    <Button
                        onClick={handleConfirm}
                        disabled={isGenerating}
                        className="w-full h-14 rounded-full text-base font-semibold shadow-soft"
                    >
                        <Check className="w-5 h-5 mr-2" />
                        Use This Avatar
                    </Button>

                    <Button
                        variant="outline"
                        onClick={handleRegenerate}
                        disabled={isGenerating}
                        className="w-full h-14 rounded-full font-semibold"
                    >
                        <RefreshCw className={cn("w-5 h-5 mr-2", isGenerating && "animate-spin")} />
                        Regenerate
                    </Button>
                </div>
            </div>
        </div>
    );
}
