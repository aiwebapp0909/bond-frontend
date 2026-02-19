import { Toaster } from "@/components/ui/toaster";
import { Toaster as Sonner } from "@/components/ui/sonner";
import { TooltipProvider } from "@/components/ui/tooltip";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { useState } from "react";
import { BrowserRouter, Routes, Route } from "react-router-dom";
import { AuthProvider } from "@/context/AuthContext";
import SplashScreen from "@/components/SplashScreen";

// Pages
import Welcome from "./pages/Welcome";
import Register from "./pages/onboarding/Register";
import Login from "./pages/onboarding/Login";
import Verification from "./pages/onboarding/Verification";
import AvatarCreation from "./pages/onboarding/AvatarCreation";
import ProfileSetup from "./pages/onboarding/ProfileSetup";
import Interests from "./pages/onboarding/Interests";
import Availability from "./pages/onboarding/Availability";
import Feed from "./pages/Feed";
import Discover from "./pages/Discover";
import Profile from "./pages/Profile";
import Search from "./pages/Search";
import Settings from "./pages/Settings";
import Notifications from "./pages/Notifications";
import Chat from "./pages/Chat";
import Messages from "./pages/Messages";
import Northstar from "./pages/Northstar";
import Legal from "./pages/Legal";
import NotFound from "./pages/NotFound";

const queryClient = new QueryClient();

import RelationshipQuizIntroPage from "./pages/onboarding/RelationshipQuizIntro";
import RelationshipQuizPage from "./pages/onboarding/RelationshipQuiz";
import RelationshipQuizResultPage from "./pages/onboarding/RelationshipQuizResult";

import { ErrorBoundary } from "./components/ErrorBoundary";

const App = () => {
    const [showSplash, setShowSplash] = useState(true);

    return (
        <ErrorBoundary>
            <QueryClientProvider client={queryClient}>
                <AuthProvider>
                    <TooltipProvider>
                        <Toaster />
                        <Sonner />
                        {showSplash && <SplashScreen onFinish={() => setShowSplash(false)} />}
                        <BrowserRouter>
                            <Routes>
                                {/* Welcome & Onboarding */}
                                <Route path="/" element={<Welcome />} />
                                <Route path="/onboarding/register" element={<Register />} />
                                <Route path="/onboarding/login" element={<Login />} />
                                <Route path="/onboarding/verification" element={<Verification />} />
                                <Route path="/onboarding/avatar-creation" element={<AvatarCreation />} />
                                <Route path="/onboarding/profile" element={<ProfileSetup />} />
                                <Route path="/onboarding/interests" element={<Interests />} />
                                <Route path="/onboarding/relationship-quiz-intro" element={<RelationshipQuizIntroPage />} />
                                <Route path="/onboarding/relationship-quiz/:step" element={<RelationshipQuizPage />} />
                                <Route path="/onboarding/relationship-quiz-result" element={<RelationshipQuizResultPage />} />
                                <Route path="/onboarding/availability" element={<Availability />} />

                                {/* Main App */}
                                <Route path="/feed" element={<Feed />} />
                                <Route path="/chat/:userId" element={<Chat />} />
                                <Route path="/messages" element={<Messages />} />
                                <Route path="/northstar" element={<Northstar />} />
                                <Route path="/discover" element={<Discover />} />
                                <Route path="/profile" element={<Profile />} />
                                <Route path="/search" element={<Search />} />
                                <Route path="/settings" element={<Settings />} />
                                <Route path="/notifications" element={<Notifications />} />
                                <Route path="/legal" element={<Legal />} />

                                {/* Catch-all */}
                                <Route path="*" element={<NotFound />} />
                            </Routes>
                        </BrowserRouter>
                    </TooltipProvider>
                </AuthProvider>
            </QueryClientProvider>
        </ErrorBoundary>
    );
};

export default App;
