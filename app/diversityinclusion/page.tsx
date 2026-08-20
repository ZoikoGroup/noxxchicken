import React from "react";
import { Inter } from "next/font/google";
import HeroSection from "./components/HeroSection";
import OurCommitmentSection from "./components/OurCommitmentSection";
import FocusAreasSection from "./components/FocusAreasSection";
import ActionsInMotionSection from "./components/ActionsInMotionSection";
import AccountabilitySection from "./components/AccountabilitySection";
import GuestEngagementSection from "./components/GuestEngagementSection";
import VoicesSection from "./components/VoicesSection";
import MetricsSection from "./components/MetricsSection";
import DisclaimerSection from "./components/DisclaimerSection";

const inter = Inter({ subsets: ["latin"] });

export default function DiversityInclusionPage() {
  return (
    <main className={`${inter.className} w-full min-h-screen overflow-x-hidden bg-white`}>
      <HeroSection />
      <OurCommitmentSection />
      <FocusAreasSection />
      <ActionsInMotionSection />
      <AccountabilitySection />
      <GuestEngagementSection />
      <VoicesSection />
      <MetricsSection />
      <DisclaimerSection />
    </main>
  );
}
