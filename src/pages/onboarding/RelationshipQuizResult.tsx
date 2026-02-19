import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import { ArrowRight, Heart, Sparkles, Users, Loader2, AlertCircle } from "lucide-react";
import { Button } from "@/components/ui/button";
import { toast } from "sonner";

export default function RelationshipQuizResultPage() {
    const navigate = useNavigate();
    const [result, setResult] = useState<{ type: string; title: string; description: string } | null>(null);
    const [isSubmitting, setIsSubmitting] = useState(false);
    const [pageError, setPageError] = useState<string | null>(null);
    const [isExclusive, setIsExclusive] = useState(false);

    useEffect(() => {
        const storedOnboarding = localStorage.getItem("onboarding_data");
        if (storedOnboarding) {
            const data = JSON.parse(storedOnboarding);
            if (data.isExclusive) setIsExclusive(true);
        }
    }, []);

    useEffect(() => {
        try {
            const stored = localStorage.getItem("quizAnswers");
            if (stored) {
                const answers = JSON.parse(stored);
                if (answers && typeof answers === 'object') {
                    calculateResult(answers);
                } else {
                    fallbackResult();
                }
            } else {
                fallbackResult();
            }
        } catch (error: any) {
            console.error("Quiz result parsing error:", error);
            setPageError("Data formatting error. Resetting...");
            localStorage.removeItem("quizAnswers");
            setTimeout(() => fallbackResult(), 1000);
        }
    }, []);

    const fallbackResult = () => {
        setPageError(null);
        setResult({
            type: "dating",
            title: "Exploring Connections",
            description: "You're taking things as they come and keeping an open mind about your journey."
        });
    };

    const calculateResult = (answers: Record<string, string>) => {
        let scores = { A: 0, B: 0, C: 0 };

        Object.values(answers).forEach((val) => {
            if (val === 'A') scores.A++;
            else if (val === 'B') scores.B++;
            else if (val === 'C') scores.C++;
        });

        if (scores.A >= scores.B && scores.A >= scores.C) {
            setResult({
                type: "commitment",
                title: "Marriage-Minded & Committed",
                description: "You value deep connection and are ready to build something lasting."
            });
        } else if (scores.B >= scores.A && scores.B >= scores.C) {
            setResult({
                type: "dating",
                title: "Open to Relationship",
                description: "You're exploring connections and taking things slow to see where they lead."
            });
        } else {
            setResult({
                type: "friendship",
                title: "Social & Friendship Focused",
                description: "You're prioritizing building a strong social circle and meaningful friendships right now."
            });
        }
    };

    const handleComplete = async () => {
        setIsSubmitting(true);
        try {
            const storedOnboarding = localStorage.getItem("onboarding_data");
            if (isExclusive && storedOnboarding) {
                const onboardingData = JSON.parse(storedOnboarding);

                // 1. Try to register the user
                let regRes = await fetch(`${import.meta.env.VITE_API_URL || "https://bond-backend-1tl6.onrender.com"}/auth/register`, {
                    method: "POST",
                    headers: { "Content-Type": "application/json" },
                    body: JSON.stringify({
                        email: onboardingData.email,
                        password: onboardingData.password,
                        intent: onboardingData.intent || "seeking_commitment",
                        relationship_status: "exclusive"
                    })
                });

                // If user already exists (409), proceed to login
                if (regRes.status === 409) {
                    // User already registered, just log them in
                    regRes = null; // Clear it
                } else if (!regRes.ok) {
                    const error = await regRes.json();
                    toast.error(error.error || "Registration failed");
                    setIsSubmitting(false);
                    return;
                }

                // 2. Log them in automatically
                const loginRes = await fetch(`${import.meta.env.VITE_API_URL || "https://bond-backend-1tl6.onrender.com"}/auth/login`, {
                    method: "POST",
                    headers: { "Content-Type": "application/json" },
                    body: JSON.stringify({
                        email: onboardingData.email,
                        password: onboardingData.password
                    })
                });

                if (loginRes.ok) {
                    const loginData = await loginRes.json();
                    localStorage.setItem("token", loginData.token);
                    toast.success("Welcome!");
                    localStorage.removeItem("onboarding_data");
                    localStorage.removeItem("quizAnswers");
                    navigate("/feed?openCompanion=true");
                } else {
                    navigate("/onboarding/login");
                }
            } else {
                // Non-exclusive flow - currently just goes to interests (if we want to follow the 4-step flow)
                // or straight to feed if that was the intended shortcut.
                // Assuming we want to follow the interests/availability if not exclusive
                // Actually, let's just go to interests to complete the 4 steps
                navigate("/onboarding/interests");
            }
        } catch (err) {
            console.error("Final onboarding error:", err);
            navigate("/feed");
        } finally {
            setIsSubmitting(false);
        }
    };

    const getIcon = () => {
        if (!result) return <Sparkles className="w-12 h-12 text-primary" />;
        if (result.type === "commitment") return <Heart className="w-12 h-12 text-primary fill-primary/20" />;
        if (result.type === "dating") return <Sparkles className="w-12 h-12 text-primary" />;
        return <Users className="w-12 h-12 text-primary" />;
    };

    if (pageError) {
        return (
            <div className="min-h-screen bg-background flex flex-col items-center justify-center p-6 text-center">
                <AlertCircle className="w-12 h-12 text-destructive mb-4" />
                <h2 className="text-xl font-bold mb-2">Something went wrong</h2>
                <p className="text-muted-foreground mb-6">{pageError}</p>
                <Button onClick={() => navigate("/onboarding/relationship-quiz-intro")}>
                    Restart Onboarding
                </Button>
            </div>
        );
    }

    if (!result) return <div className="min-h-screen bg-background flex items-center justify-center">Analyzing...</div>;

    return (
        <div className="min-h-screen bg-background flex flex-col items-center justify-center p-6 text-center">
            <div className="w-24 h-24 rounded-full bg-primary/10 flex items-center justify-center mb-8 animate-in zoom-in-50 duration-700">
                {getIcon()}
            </div>

            <span className="text-sm font-semibold uppercase tracking-widest text-muted-foreground mb-2 animate-in fade-in slide-in-from-bottom-4 duration-700 delay-100">
                Your Relationship Style
            </span>

            <h1 className="text-3xl md:text-4xl font-bold mb-4 animate-in fade-in slide-in-from-bottom-4 duration-700 delay-200">
                {result.title}
            </h1>

            <p className="text-muted-foreground text-lg max-w-md mb-12 animate-in fade-in slide-in-from-bottom-4 duration-700 delay-300">
                {result.description}
            </p>

            <div className="bg-card border border-border/50 p-6 rounded-2xl max-w-sm w-full mb-10 shadow-sm animate-in fade-in slide-in-from-bottom-4 duration-700 delay-400">
                <p className="text-sm text-muted-foreground italic mb-3">
                    {isExclusive
                        ? "Bond is aligned with God's vision of a romantic relationship of 1 man & 1 woman."
                        : "This result will be displayed on your profile to help others understand your intentions."
                    }
                </p>
                {isExclusive && (
                    <p className="text-xs font-bold text-primary italic">
                        "what God has joined together, let man not separate | Mark 10:9"
                    </p>
                )}
            </div>

            <Button
                onClick={handleComplete}
                disabled={isSubmitting}
                className="h-14 px-10 rounded-full text-lg font-semibold shadow-soft animate-in fade-in slide-in-from-bottom-4 duration-700 delay-500"
            >
                {isSubmitting ? (
                    <>
                        Finalizing Setup...
                        <Loader2 className="w-5 h-5 ml-2 animate-spin" />
                    </>
                ) : (
                    <>
                        {isExclusive ? "Talk to your Bond Companion" : "Continue to Interests"}
                        <ArrowRight className="w-5 h-5 ml-2" />
                    </>
                )}
            </Button>

            <p className="mt-8 text-[10px] text-muted-foreground/60 max-w-xs animate-in fade-in duration-1000 delay-700">
                By continuing, you agree to our <button onClick={() => navigate("/legal")} className="underline">Terms & Privacy</button>.
                Bond includes a 1-year free trial, followed by a $5/month subscription.
            </p>
        </div>
    );
}
