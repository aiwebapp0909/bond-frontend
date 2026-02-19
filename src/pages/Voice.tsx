import { Mic, Radio, Users } from "lucide-react";
import { AppLayout } from "@/components/layout/AppLayout";
import { Button } from "@/components/ui/button";

export default function VoicePage() {
  return (
    <AppLayout>
      <div className="min-h-screen bg-background flex flex-col items-center justify-center px-6">
        <div className="text-center max-w-sm">
          <div className="relative mb-8">
            <div className="absolute inset-0 blur-3xl bg-primary/20 rounded-full" />
            <div className="relative w-24 h-24 rounded-full bg-gradient-to-br from-primary to-primary/70 flex items-center justify-center mx-auto">
              <Mic className="w-10 h-10 text-primary-foreground" />
            </div>
          </div>

          <h1 className="text-2xl font-bold mb-3">Voice Rooms</h1>
          <p className="text-muted-foreground mb-8">
            Join live audio conversations with people who share your interests.
            Coming soon!
          </p>

          <div className="space-y-4">
            <div className="flex items-center gap-3 p-4 rounded-2xl bg-accent/50 text-left">
              <div className="w-10 h-10 rounded-full bg-primary/10 flex items-center justify-center shrink-0">
                <Radio className="w-5 h-5 text-primary" />
              </div>
              <div>
                <p className="font-medium text-sm">Topic Rooms</p>
                <p className="text-xs text-muted-foreground">
                  Join conversations about hiking, art, music & more
                </p>
              </div>
            </div>

            <div className="flex items-center gap-3 p-4 rounded-2xl bg-accent/50 text-left">
              <div className="w-10 h-10 rounded-full bg-primary/10 flex items-center justify-center shrink-0">
                <Users className="w-5 h-5 text-primary" />
              </div>
              <div>
                <p className="font-medium text-sm">Private Chats</p>
                <p className="text-xs text-muted-foreground">
                  Talk one-on-one with your bonds
                </p>
              </div>
            </div>
          </div>

          <Button
            disabled
            className="w-full mt-8 rounded-full h-12 opacity-50"
          >
            Coming Soon
          </Button>
        </div>
      </div>
    </AppLayout>
  );
}
