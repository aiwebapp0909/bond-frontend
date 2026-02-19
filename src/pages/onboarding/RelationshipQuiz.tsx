import { useState, useEffect } from "react";
import { useNavigate, useParams } from "react-router-dom";
import { Check } from "lucide-react";
import { relationshipQuestions } from "@/data/relationshipQuiz";
import { cn } from "@/lib/utils";

export default function RelationshipQuizPage() {
    const navigate = useNavigate();
    const { step } = useParams();
    const currentStep = parseInt(step || "1");
    const questionIndex = currentStep - 1;
    const question = relationshipQuestions[questionIndex];

    const [selectedOption, setSelectedOption] = useState<string | null>(null);

    // Reset selected option when step changes
    useEffect(() => {
        setSelectedOption(null);
    }, [currentStep]);

    // Retrieve answers from localStorage or initialize empty
    const getStoredAnswers = () => {
        const stored = localStorage.getItem("quizAnswers");
        if (!stored) return {};
        try {
            const parsed = JSON.parse(stored);
            return (parsed && typeof parsed === 'object') ? parsed : {};
        } catch (e) {
            console.error("Malformed quiz answers in storage, resetting.");
            localStorage.removeItem("quizAnswers");
            return {};
        }
    };

    const handleOptionSelect = (value: string) => {
        setSelectedOption(value);

        // Auto-advance after small delay for better UX
        setTimeout(() => {
            handleNext(value);
        }, 400);
    };

    const handleNext = (value: string) => {
        const answers = getStoredAnswers();
        answers[currentStep.toString()] = value;
        localStorage.setItem("quizAnswers", JSON.stringify(answers));

        if (currentStep < relationshipQuestions.length) {
            navigate(`/onboarding/relationship-quiz/${currentStep + 1}`);
        } else {
            navigate("/onboarding/relationship-quiz-result");
        }
    };

    if (!question) {
        // Fallback if step is out of bounds
        return (
            <div className="min-h-screen bg-background flex items-center justify-center p-6 text-center">
                <div className="space-y-4">
                    <p className="text-muted-foreground">Oops! Something went wrong with the quiz flow.</p>
                    <button
                        onClick={() => navigate("/onboarding/relationship-quiz-intro")}
                        className="text-primary font-bold underline"
                    >
                        Restart Quiz
                    </button>
                </div>
            </div>
        );
    }

    return (
        <div className="min-h-screen bg-background flex flex-col">
            {/* Progress Bar */}
            <div className="px-6 py-8">
                <div className="flex justify-between text-xs text-muted-foreground mb-2 font-medium uppercase tracking-wider">
                    <span>Question {currentStep}</span>
                    <span>{relationshipQuestions.length} Total</span>
                </div>
                <div className="h-1.5 bg-muted rounded-full overflow-hidden">
                    <div
                        className="h-full bg-primary rounded-full transition-all duration-500 ease-out"
                        style={{ width: `${(currentStep / relationshipQuestions.length) * 100}%` }}
                    />
                </div>
            </div>

            <div className="flex-1 px-6 flex flex-col justify-center max-w-lg mx-auto w-full pb-10">
                <span className="text-primary text-sm font-semibold tracking-wider uppercase mb-3 animate-in fade-in slide-in-from-bottom-2 duration-500">
                    {question.subtitle}
                </span>
                <h2 className="text-2xl md:text-3xl font-bold mb-8 leading-tight animate-in fade-in slide-in-from-bottom-3 duration-500 delay-100">
                    {question.question}
                </h2>

                <div className="space-y-3">
                    {question.options.map((option, idx) => (
                        <button
                            key={option.value}
                            onClick={() => handleOptionSelect(option.value)}
                            className={cn(
                                "w-full text-left p-5 rounded-2xl border-2 transition-all duration-200 flex items-center justify-between group animate-in fade-in slide-in-from-bottom-4 fill-mode-both",
                                selectedOption === option.value
                                    ? "border-primary bg-primary/5 shadow-sm"
                                    : "border-border bg-card hover:border-primary/50 hover:bg-accent/5"
                            )}
                            style={{ animationDelay: `${200 + (idx * 100)}ms` }}
                        >
                            <span className={cn(
                                "font-medium text-lg",
                                selectedOption === option.value ? "text-primary" : "text-foreground group-hover:text-primary transition-colors"
                            )}>
                                {option.text}
                            </span>
                            <div className={cn(
                                "w-6 h-6 rounded-full border-2 flex items-center justify-center transition-colors",
                                selectedOption === option.value
                                    ? "border-primary bg-primary text-white"
                                    : "border-muted-foreground/30 group-hover:border-primary/50"
                            )}>
                                {selectedOption === option.value && <Check className="w-3.5 h-3.5" />}
                            </div>
                        </button>
                    ))}
                </div>
            </div>
        </div>
    );
}
