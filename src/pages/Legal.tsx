import { useNavigate } from "react-router-dom";
import { ArrowLeft, Shield, FileText, Lock } from "lucide-react";

export default function LegalPage() {
    const navigate = useNavigate();

    return (
        <div className="min-h-screen bg-background">
            <header className="sticky top-0 z-30 bg-background/95 backdrop-blur-lg border-b border-border/50">
                <div className="flex items-center gap-3 px-4 py-3">
                    <button
                        onClick={() => navigate(-1)}
                        className="w-10 h-10 rounded-full bg-muted flex items-center justify-center shrink-0"
                    >
                        <ArrowLeft className="w-5 h-5" />
                    </button>
                    <h1 className="text-xl font-bold">Privacy & Terms</h1>
                </div>
            </header>

            <div className="p-6 space-y-8 max-w-2xl mx-auto pb-12">
                <section className="space-y-4">
                    <div className="flex items-center gap-3 text-primary">
                        <Shield className="w-6 h-6" />
                        <h2 className="text-xl font-bold">Privacy Policy</h2>
                    </div>
                    <div className="prose prose-sm dark:prose-invert text-muted-foreground leading-relaxed">
                        <p>Last updated: February 2026</p>
                        <p>
                            At Bond, your privacy is our highest priority. We are committed to protecting
                            your personal information and your right to privacy based on Christian values of
                            trust and integrity.
                        </p>
                        <h3 className="text-foreground font-semibold mt-4">1. Data We Collect</h3>
                        <p>
                            We collect information that you provide to us directly, such as your name,
                            email address, profile photos, and interests. We also collect data about your
                            interactions within the app to improve your experience.
                        </p>
                        <h3 className="text-foreground font-semibold mt-4">2. Subscription Disclosure</h3>
                        <p>
                            Bond offers a 365-day free trial. After the trial period, a subscription of
                            $5/month is required to maintain access to premium features like messaging
                            and discovery. You can cancel at any time.
                        </p>
                    </div>
                </section>

                <section className="space-y-4 border-t border-border/50 pt-8">
                    <div className="flex items-center gap-3 text-primary">
                        <FileText className="w-6 h-6" />
                        <h2 className="text-xl font-bold">Terms of Service</h2>
                    </div>
                    <div className="prose prose-sm dark:prose-invert text-muted-foreground leading-relaxed">
                        <p>
                            By using Bond, you agree to treat all members with respect and kindness.
                            We maintain a safe environment for building meaningful connections.
                        </p>
                        <h3 className="text-foreground font-semibold mt-4">1. User Conduct</h3>
                        <p>
                            Harassment, inappropriate content, or dishonest behavior will result in
                            immediate account termination.
                        </p>
                        <h3 className="text-foreground font-semibold mt-4">2. Account Deletion</h3>
                        <p>
                            You may delete your account at any time via the Settings menu. Upon deletion,
                            all your personal data is permanently removed from our active servers.
                        </p>
                    </div>
                </section>

                <section className="bg-muted/30 p-6 rounded-2xl border border-border/50">
                    <div className="flex items-center gap-3 text-primary mb-2">
                        <Lock className="w-5 h-5" />
                        <span className="font-semibold">Safe & Secure</span>
                    </div>
                    <p className="text-sm text-muted-foreground">
                        We use industry-standard encryption to protect your data. Your private
                        conversations are only visible to you and the person you're speaking with.
                    </p>
                </section>
            </div>
        </div>
    );
}
