import { useNavigate } from "react-router-dom";
import { ArrowRight, Sparkles } from "lucide-react";
import { Button } from "@/components/ui/button";

export default function RelationshipQuizIntroPage() {
    const navigate = useNavigate();

    return (
        <div className="min-h-screen bg-background flex flex-col items-center justify-center p-6 text-center">
            <div className="w-20 h-20 rounded-full bg-primary/10 flex items-center justify-center mb-8 animate-in zoom-in-50 duration-500">
                <Sparkles className="w-10 h-10 text-primary" />
            </div>

            <h1 className="text-3xl font-bold mb-4 animate-in fade-in slide-in-from-bottom-4 duration-700">
                Let's find your vibe
            </h1>

            <p className="text-muted-foreground text-lg max-w-md mb-10 animate-in fade-in slide-in-from-bottom-4 duration-700 delay-100">
                Answer 10 quick questions to help us understand what you're truly looking for. The result will be displayed on your profile.
            </p>

            <Button
                onClick={() => navigate("/onboarding/relationship-quiz/1")}
                className="h-14 px-8 rounded-full text-lg font-semibold shadow-soft animate-in fade-in slide-in-from-bottom-4 duration-700 delay-200"
            >
                Start Quiz
                <ArrowRight className="w-5 h-5 ml-2" />
            </Button>
        </div>
    );
}
