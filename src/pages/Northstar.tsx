import { useState } from "react";
import { NorthstarGuide } from "@/components/features/NorthstarGuide";
import { AppLayout } from "@/components/layout/AppLayout";

export default function NorthstarPage() {
  const [isNorthstarOpen] = useState(true);

  return (
    <AppLayout>
      <NorthstarGuide isOpen={isNorthstarOpen} onClose={() => {}} />
    </AppLayout>
  );
}
