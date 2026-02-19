import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { ArrowLeft, Star, ChevronRight, CheckCircle, Sparkles, Target, Heart, Compass, Users } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Progress } from "@/components/ui/progress";
import { Avatar, AvatarImage, AvatarFallback } from "@/components/ui/avatar";
import { cn } from "@/lib/utils";
import {
  Sheet,
  SheetContent,
  SheetHeader,
  SheetTitle,
} from "@/components/ui/sheet";


interface GuideSection {
  id: string;
  icon: React.ElementType;
  title: string;
  description: string;
  progress: number;
  items: { label: string; completed: boolean }[];
}

const guideSections: GuideSection[] = [
  {
    id: "profile",
    icon: Users,
    title: "Perfect Your Profile",
    description: "Make your profile irresistible",
    progress: 60,
    items: [
      { label: "Add a genuine smile photo", completed: true },
      { label: "Write an authentic bio", completed: true },
      { label: "Add 5+ interests", completed: true },
      { label: "Verify your profile", completed: false },
      { label: "Add availability times", completed: false },
    ],
  },
  {
    id: "personality",
    icon: Heart,
    title: "Know Yourself Better",
    description: "Discover your connection style",
    progress: 0,
    items: [
      { label: "Complete Love Language quiz", completed: false },
      { label: "Take Attachment Style assessment", completed: false },
      { label: "Define your core values", completed: false },
      { label: "Identify deal-breakers & must-haves", completed: false },
    ],
  },
  {
    id: "traits",
    icon: Target,
    title: "Define Your Ideal Bond",
    description: "What are you looking for?",
    progress: 0,
    items: [
      { label: "Select desired personality traits", completed: false },
      { label: "Choose lifestyle preferences", completed: false },
      { label: "Set age and location preferences", completed: false },
      { label: "Define relationship goals", completed: false },
    ],
  },
  {
    id: "growth",
    icon: Sparkles,
    title: "Become Your Best Self",
    description: "Personal growth for better connections",
    progress: 0,
    items: [
      { label: "Read: 5 Conversation Starters That Work", completed: false },
      { label: "Practice: Active Listening Exercise", completed: false },
      { label: "Reflect: What Makes You Unique", completed: false },
      { label: "Challenge: Compliment 3 People Today", completed: false },
    ],
  },
];

interface PersonalityQuestion {
  id: string;
  question: string;
  options: string[];
}

const personalityQuestions: PersonalityQuestion[] = [
  {
    id: "1",
    question: "After a long day, how do you prefer to recharge?",
    options: ["Quiet time alone", "Hanging out with close friends", "Going to a social event", "Quality time with one person"],
  },
  {
    id: "2",
    question: "What's most important to you in a partner?",
    options: ["Shared values & faith", "Sense of humor", "Ambition & drive", "Kindness & empathy"],
  },
  {
    id: "3",
    question: "How do you handle disagreements?",
    options: ["Need time to process", "Want to talk it out immediately", "Seek compromise quickly", "Focus on understanding first"],
  },
];

interface NorthstarGuideProps {
  isOpen: boolean;
  onClose: () => void;
}

export function NorthstarGuide({ isOpen, onClose }: NorthstarGuideProps) {
  const navigate = useNavigate();
  const [activeSection, setActiveSection] = useState<string | null>(null);
  const [quizStep, setQuizStep] = useState(0);
  const [quizAnswers, setQuizAnswers] = useState<Record<string, string>>({});

  const overallProgress = Math.round(
    guideSections.reduce((acc, s) => acc + s.progress, 0) / guideSections.length
  );

  const handleStartQuiz = () => {
    setActiveSection("quiz");
    setQuizStep(0);
  };

  const handleQuizAnswer = (answer: string) => {
    setQuizAnswers(prev => ({ ...prev, [personalityQuestions[quizStep].id]: answer }));
    if (quizStep < personalityQuestions.length - 1) {
      setQuizStep(prev => prev + 1);
    } else {
      setActiveSection("quiz-complete");
    }
  };

  const handleBack = () => {
    setActiveSection(null);
  };

  return (
    <Sheet open={isOpen} onOpenChange={(open) => !open && onClose()}>
      <SheetContent side="bottom" className="h-[95vh] rounded-t-3xl p-0">
        <div className="flex flex-col h-full overflow-hidden">
          {/* Header */}
          <SheetHeader className="p-4 border-b border-border/50 shrink-0">
            <div className="flex items-center gap-3">
              <button
                onClick={() => navigate(-1)}
                className="w-8 h-8 rounded-full bg-muted flex items-center justify-center hover:bg-muted/80 transition-colors"
              >
                <ArrowLeft className="w-4 h-4" />
              </button>
              <div className="w-12 h-12 rounded-full bg-gradient-to-br from-amber-400 to-amber-600 flex items-center justify-center">
                <Star className="w-6 h-6 text-white" />
              </div>
              <div className="flex-1">
                <SheetTitle className="text-left">Northstar</SheetTitle>
                <p className="text-xs text-muted-foreground">
                  Your connection guide
                </p>
              </div>
            </div>
          </SheetHeader>

          {/* Content */}
          <div className="flex-1 overflow-y-auto">
            {/* Dashboard */}
            {!activeSection && (
              <>
                {/* Overall Progress */}
                <div className="p-4 border-b border-border/50 bg-gradient-to-r from-amber-50 to-orange-50 dark:from-amber-950/20 dark:to-orange-950/20">
                  <div className="flex items-center justify-between mb-2">
                    <p className="text-sm font-medium">Your Bond Readiness</p>
                    <span className="text-sm font-bold text-primary">{overallProgress}%</span>
                  </div>
                  <Progress value={overallProgress} className="h-2" />
                  <p className="text-xs text-muted-foreground mt-2">
                    Complete more steps to improve your connection success!
                  </p>
                </div>

                {/* Daily Insight */}
                <div className="p-4 border-b border-border/50">
                  <div className="p-4 rounded-2xl bg-accent/50">
                    <div className="flex items-start gap-3">
                      <div className="w-10 h-10 rounded-full bg-primary/10 flex items-center justify-center shrink-0">
                        <Compass className="w-5 h-5 text-primary" />
                      </div>
                      <div>
                        <p className="font-medium text-sm">Today's Insight</p>
                        <p className="text-sm text-muted-foreground mt-1">
                          "The best relationships start with two people who are already complete on their own."
                        </p>
                        <p className="text-xs text-primary mt-2 font-medium">
                          Focus on being your best self today ✨
                        </p>
                      </div>
                    </div>
                  </div>
                </div>

                {/* Sections */}
                <div className="p-4 space-y-3">
                  <h3 className="text-sm font-semibold text-muted-foreground">Your Journey</h3>

                  {guideSections.map((section) => {
                    const Icon = section.icon;
                    return (
                      <button
                        key={section.id}
                        onClick={() => section.id === "personality" ? handleStartQuiz() : setActiveSection(section.id)}
                        className="w-full flex items-center gap-3 p-4 rounded-2xl bg-card border border-border/50 transition-colors hover:bg-muted/50"
                      >
                        <div className={cn(
                          "w-12 h-12 rounded-full flex items-center justify-center",
                          section.progress === 100 ? "bg-green-100 dark:bg-green-900/30" : "bg-accent"
                        )}>
                          <Icon className={cn(
                            "w-6 h-6",
                            section.progress === 100 ? "text-green-600" : "text-primary"
                          )} />
                        </div>
                        <div className="flex-1 text-left">
                          <p className="font-medium text-sm">{section.title}</p>
                          <p className="text-xs text-muted-foreground">{section.description}</p>
                          <div className="flex items-center gap-2 mt-2">
                            <Progress value={section.progress} className="h-1.5 flex-1" />
                            <span className="text-xs font-medium">{section.progress}%</span>
                          </div>
                        </div>
                        <ChevronRight className="w-5 h-5 text-muted-foreground" />
                      </button>
                    );
                  })}
                </div>
              </>
            )}

            {/* Section Detail */}
            {activeSection && activeSection !== "quiz" && activeSection !== "quiz-complete" && (
              <div className="p-4">
                <button
                  onClick={handleBack}
                  className="flex items-center gap-2 text-sm text-muted-foreground mb-4"
                >
                  <ChevronRight className="w-4 h-4 rotate-180" />
                  Back
                </button>

                {(() => {
                  const section = guideSections.find(s => s.id === activeSection);
                  if (!section) return null;
                  const Icon = section.icon;

                  return (
                    <div className="space-y-4">
                      <div className="flex items-center gap-3">
                        <div className="w-12 h-12 rounded-full bg-accent flex items-center justify-center">
                          <Icon className="w-6 h-6 text-primary" />
                        </div>
                        <div>
                          <h3 className="font-semibold">{section.title}</h3>
                          <p className="text-sm text-muted-foreground">{section.description}</p>
                        </div>
                      </div>

                      <div className="space-y-2">
                        {section.items.map((item, idx) => (
                          <div
                            key={idx}
                            className={cn(
                              "flex items-center gap-3 p-4 rounded-xl transition-colors",
                              item.completed ? "bg-green-50 dark:bg-green-900/20" : "bg-muted/50"
                            )}
                          >
                            <CheckCircle className={cn(
                              "w-5 h-5",
                              item.completed ? "text-green-600" : "text-muted-foreground"
                            )} />
                            <span className={cn(
                              "text-sm flex-1",
                              item.completed && "line-through text-muted-foreground"
                            )}>
                              {item.label}
                            </span>
                            {!item.completed && (
                              <Button size="sm" variant="outline" className="rounded-full h-8">
                                Start
                              </Button>
                            )}
                          </div>
                        ))}
                      </div>
                    </div>
                  );
                })()}
              </div>
            )}

            {/* Quiz */}
            {activeSection === "quiz" && (
              <div className="p-4">
                <button
                  onClick={handleBack}
                  className="flex items-center gap-2 text-sm text-muted-foreground mb-4"
                >
                  <ChevronRight className="w-4 h-4 rotate-180" />
                  Back
                </button>

                <div className="text-center mb-6">
                  <div className="w-16 h-16 rounded-full bg-accent flex items-center justify-center mx-auto mb-4">
                    <Heart className="w-8 h-8 text-primary" />
                  </div>
                  <h3 className="font-semibold text-lg">Know Yourself Better</h3>
                  <p className="text-sm text-muted-foreground mt-1">
                    Question {quizStep + 1} of {personalityQuestions.length}
                  </p>
                  <Progress
                    value={((quizStep + 1) / personalityQuestions.length) * 100}
                    className="h-1.5 mt-4"
                  />
                </div>

                <div className="space-y-4">
                  <p className="font-medium text-center">
                    {personalityQuestions[quizStep].question}
                  </p>

                  <div className="space-y-2">
                    {personalityQuestions[quizStep].options.map((option) => (
                      <button
                        key={option}
                        onClick={() => handleQuizAnswer(option)}
                        className="w-full p-4 rounded-xl bg-card border border-border/50 text-left transition-colors hover:bg-accent hover:border-primary"
                      >
                        {option}
                      </button>
                    ))}
                  </div>
                </div>
              </div>
            )}

            {/* Quiz Complete */}
            {activeSection === "quiz-complete" && (
              <div className="p-4 text-center">
                <div className="w-20 h-20 rounded-full bg-green-100 dark:bg-green-900/30 flex items-center justify-center mx-auto mb-4">
                  <CheckCircle className="w-10 h-10 text-green-600" />
                </div>
                <h3 className="font-semibold text-lg mb-2">Great Job! 🎉</h3>
                <p className="text-sm text-muted-foreground mb-6">
                  You've completed the personality assessment. We'll use these insights to help you find more compatible connections.
                </p>
                <Button onClick={handleBack} className="rounded-full">
                  Continue Your Journey
                </Button>
              </div>
            )}
          </div>
        </div>
      </SheetContent>
    </Sheet>
  );
}
