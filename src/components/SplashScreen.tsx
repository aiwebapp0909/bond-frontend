import { useEffect, useState, useRef } from "react";
import logo from "@/assets/logo.png";

export default function SplashScreen({ onFinish }: { onFinish: () => void }) {
    const [isVisible, setIsVisible] = useState(true);
    const [isAnimatingOut, setIsAnimatingOut] = useState(false);
    const finishCalled = useRef(false);

    useEffect(() => {
        // Start exit animation after 2.5s
        const exitTimer = setTimeout(() => {
            setIsAnimatingOut(true);
        }, 2500);

        // Unmount after animation completes (e.g. 500ms exit)
        const finishTimer = setTimeout(() => {
            if (!finishCalled.current) {
                finishCalled.current = true;
                onFinish();
            }
        }, 3000);

        return () => {
            clearTimeout(exitTimer);
            clearTimeout(finishTimer);
        };
    }, [onFinish]);

    if (!isVisible) return null;

    return (
        <div
            className={`fixed inset-0 z-[100] flex flex-col items-center justify-center bg-background transition-opacity duration-1000 ${
                isAnimatingOut ? "opacity-0" : "opacity-100"
            }`}
            style={{ pointerEvents: isAnimatingOut ? "none" : "auto" }}
        >
            <div className="relative flex flex-col items-center animate-in fade-in zoom-in-95 duration-1000 slide-in-from-bottom-5">
                <div className="relative w-32 h-32 md:w-48 md:h-48 mb-6 rounded-3xl overflow-hidden shadow-2xl bg-gradient-to-br from-primary/20 to-accent/20 flex items-center justify-center border border-white/10">
                    {/* Pulsing effect behind logo */}
                    <div className="absolute inset-0 bg-primary/10 animate-pulse" />
                    <img src={logo} alt="Bond Logo" className="w-full h-full object-cover" />
                </div>

                <div className="text-center space-y-2">
                    <p className="text-muted-foreground text-sm md:text-base tracking-widest uppercase font-medium animate-in fade-in slide-in-from-bottom-2 duration-1000 delay-700">
                        Connect Deeply
                    </p>
                </div>
            </div>
        </div>
    );
}
