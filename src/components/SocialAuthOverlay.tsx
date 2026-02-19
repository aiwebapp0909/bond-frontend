import { useEffect, useState } from "react";
import { Loader2, CheckCircle2 } from "lucide-react";
import { cn } from "@/lib/utils";

interface SocialAuthOverlayProps {
    isOpen: boolean;
    provider: string;
    onComplete: () => void;
}

export function SocialAuthOverlay({ isOpen, provider, onComplete }: SocialAuthOverlayProps) {
    const [status, setStatus] = useState<"connecting" | "fetching" | "success">("connecting");

    useEffect(() => {
        if (isOpen) {
            setStatus("connecting");

            const timer1 = setTimeout(() => {
                setStatus("fetching");
            }, 1500);

            const timer2 = setTimeout(() => {
                setStatus("success");
            }, 3000);

            const timer3 = setTimeout(() => {
                onComplete();
            }, 4000);

            return () => {
                clearTimeout(timer1);
                clearTimeout(timer2);
                clearTimeout(timer3);
            };
        }
    }, [isOpen, onComplete]);

    if (!isOpen) return null;

    return (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-background/80 backdrop-blur-sm animate-in fade-in duration-300">
            <div className="bg-card border border-border/50 p-8 rounded-3xl shadow-2xl max-w-xs w-full text-center space-y-6 animate-in zoom-in-95 duration-300">
                <div className="flex justify-center">
                    {status === "success" ? (
                        <div className="w-16 h-16 rounded-full bg-green-500/10 flex items-center justify-center animate-in zoom-in duration-500">
                            <CheckCircle2 className="w-10 h-10 text-green-500" />
                        </div>
                    ) : (
                        <div className="w-16 h-16 rounded-full bg-primary/10 flex items-center justify-center">
                            <Loader2 className="w-10 h-10 text-primary animate-spin" />
                        </div>
                    )}
                </div>

                <div>
                    <h2 className="text-xl font-bold">
                        {status === "connecting" && `Connecting to ${provider}`}
                        {status === "fetching" && "Fetching Account Info"}
                        {status === "success" && "Success!"}
                    </h2>
                    <p className="text-sm text-muted-foreground mt-2">
                        {status === "connecting" && "Please wait while we establish a secure connection."}
                        {status === "fetching" && "Getting your profile details securely."}
                        {status === "success" && `Your ${provider} account is connected.`}
                    </p>
                </div>

                <div className="flex justify-center gap-1">
                    <div className={cn("w-1.5 h-1.5 rounded-full transition-colors duration-300",
                        status === "connecting" ? "bg-primary" : "bg-muted")} />
                    <div className={cn("w-1.5 h-1.5 rounded-full transition-colors duration-300",
                        status === "fetching" ? "bg-primary" : "bg-muted")} />
                    <div className={cn("w-1.5 h-1.5 rounded-full transition-colors duration-300",
                        status === "success" ? "bg-primary" : "bg-muted")} />
                </div>
            </div>
        </div>
    );
}
