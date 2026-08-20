// app/page.tsx
import React from "react";
import HeroBanner from "./components/HeroBanner";
import AIJobMatchingEngine from "./components/AIJobMatchingEngine";
import FranchiseOpportunities from "./components/FranchiseOpportunities";
import CultureAndValues from "./components/CultureAndValues";
import LearningAndDevelopmentHub from "./components/LearningAndDevelopmentHub";
import SimpleApplicationProcess from "./components/SimpleApplicationProcess";
import JoinFamilySection from "./components/JoinFamilySection";

export default function Page() {
  return (
    <main className="w-full min-h-screen m-0 p-0 overflow-x-hidden bg-[#FFF8F0]">
      <HeroBanner />
      <AIJobMatchingEngine />
      <FranchiseOpportunities />
      <CultureAndValues />
      <LearningAndDevelopmentHub />
      <SimpleApplicationProcess />
      <JoinFamilySection />
    </main>
  );
}