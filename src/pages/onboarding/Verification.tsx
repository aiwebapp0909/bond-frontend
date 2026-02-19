import { useState, useRef, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import { ArrowLeft, Check, Camera, RotateCcw } from "lucide-react";
import { Button } from "@/components/ui/button";
import { toast } from "sonner";
import { cn } from "@/lib/utils";

export default function VerificationPage() {
    const navigate = useNavigate();
    const videoRef = useRef<HTMLVideoElement>(null);
    const canvasRef = useRef<HTMLCanvasElement>(null);
    const [stream, setStream] = useState<MediaStream | null>(null);
    const [capturedImage, setCapturedImage] = useState<string | null>(null);
    const [isVerifying, setIsVerifying] = useState(false);
    const [verified, setVerified] = useState(false);

    // Initialize camera
    useEffect(() => {
        startCamera();
        return () => stopCamera();
    }, []);

    const startCamera = async () => {
        try {
            const mediaStream = await navigator.mediaDevices.getUserMedia({
                video: { facingMode: "user" }
            });
            setStream(mediaStream);
            if (videoRef.current) {
                videoRef.current.srcObject = mediaStream;
            }
        } catch (err) {
            console.error("Error accessing camera:", err);
            toast.error("Could not access camera. Please allow camera access.");
        }
    };

    const stopCamera = () => {
        if (stream) {
            stream.getTracks().forEach(track => track.stop());
            setStream(null);
        }
    };

    const capturePhoto = () => {
        if (videoRef.current && canvasRef.current) {
            const video = videoRef.current;
            const canvas = canvasRef.current;
            const context = canvas.getContext("2d");

            if (context) {
                canvas.width = video.videoWidth;
                canvas.height = video.videoHeight;
                context.drawImage(video, 0, 0, canvas.width, canvas.height);

                const imageData = canvas.toDataURL("image/png");
                setCapturedImage(imageData);

                // Simulate verification process
                setIsVerifying(true);
                setTimeout(() => {
                    setIsVerifying(false);
                    setVerified(true);
                    toast.success("Identity verified successfully!");
                }, 1500); // Fake delay
            }
        }
    };

    const retakePhoto = () => {
        setCapturedImage(null);
        setVerified(false);
    };

    const handleContinue = () => {
        if (verified) {
            stopCamera();
            // Pass the captured image to the next screen if needed (e.g. for avatar gen)
            // For now we persist it in localStorage or just navigate
            localStorage.setItem("user_verification_photo", capturedImage || "");
            navigate("/onboarding/profile");
        }
    };

    return (
        <div className="min-h-screen bg-background flex flex-col">
            {/* Header */}
            <div className="flex items-center px-4 py-4">
                <button
                    onClick={() => navigate("/onboarding/register")}
                    className="w-10 h-10 rounded-full bg-muted flex items-center justify-center hover:bg-muted/80 transition-colors"
                >
                    <ArrowLeft className="w-5 h-5" />
                </button>
                <div className="flex-1 text-center">
                    <span className="text-sm text-muted-foreground">Step 2 of 4</span>
                </div>
                <div className="w-10" />
            </div>

            {/* Progress Bar */}
            <div className="px-6 mb-8">
                <div className="h-1 bg-muted rounded-full overflow-hidden">
                    <div className="h-full w-2/5 bg-primary rounded-full transition-all duration-500" />
                </div>
            </div>

            {/* Content */}
            <div className="flex-1 px-6 flex flex-col items-center">
                <h1 className="text-2xl font-bold mb-2">Verify your profile</h1>
                <p className="text-center text-muted-foreground mb-8">
                    Follow the instructions below to verify your profile..
                </p>

                {/* Camera Viewport */}
                <div className="relative w-full max-w-sm aspect-[3/4] rounded-[2.5rem] overflow-hidden bg-black shadow-2xl border-4 border-muted">
                    {!capturedImage ? (
                        <>
                            <video
                                ref={videoRef}
                                autoPlay
                                playsInline
                                muted
                                className="w-full h-full object-cover transform scale-x-[-1]" // Mirror effect
                            />
                            <div className="absolute inset-0 border-[3rem] border-black/30 rounded-[2.5rem] pointer-events-none" />
                            {/* Face Guide Overlay */}
                            <div className="absolute inset-0 flex items-center justify-center pointer-events-none">
                                <div className="w-48 h-64 border-2 border-white/50 rounded-[45%] border-dashed" />
                            </div>
                        </>
                    ) : (
                        <div className="relative w-full h-full">
                            <img
                                src={capturedImage}
                                alt="Captured"
                                className="w-full h-full object-cover transform scale-x-[-1]"
                            />
                            {isVerifying && (
                                <div className="absolute inset-0 flex flex-col items-center justify-center bg-black/60 backdrop-blur-sm text-white">
                                    <div className="w-10 h-10 border-4 border-white/30 border-t-white rounded-full animate-spin mb-3" />
                                    <p className="font-semibold">Verifying...</p>
                                </div>
                            )}
                            {verified && !isVerifying && (
                                <div className="absolute inset-0 flex flex-col items-center justify-center bg-green-500/20 backdrop-blur-[1px]">
                                    <div className="w-16 h-16 bg-green-500 rounded-full flex items-center justify-center shadow-lg animate-in zoom-in">
                                        <Check className="w-8 h-8 text-white" strokeWidth={3} />
                                    </div>
                                    <p className="mt-4 font-bold text-white text-lg drop-shadow-md">Verified!</p>
                                </div>
                            )}
                        </div>
                    )}
                </div>

                {/* hidden canvas for capture */}
                <canvas ref={canvasRef} className="hidden" />

                {/* Controls */}
                <div className="w-full max-w-sm mt-8 space-y-4">
                    {!capturedImage ? (
                        <Button
                            onClick={capturePhoto}
                            className="w-full h-14 rounded-full text-base font-semibold shadow-soft"
                        >
                            <Camera className="w-5 h-5 mr-2" />
                            Take Selfie
                        </Button>
                    ) : (
                        <div className="flex gap-3">
                            <Button
                                variant="outline"
                                onClick={retakePhoto}
                                className="flex-1 h-14 rounded-full font-semibold border-2"
                                disabled={isVerifying}
                            >
                                <RotateCcw className="w-5 h-5 mr-2" />
                                Retake
                            </Button>
                            <Button
                                onClick={handleContinue}
                                disabled={!verified || isVerifying}
                                className="flex-1 h-14 rounded-full text-base font-semibold shadow-soft"
                            >
                                Continue
                            </Button>
                        </div>
                    )}
                </div>
            </div>
        </div>
    );
}
