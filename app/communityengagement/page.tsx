import React from "react";
import HeroSection from "./components/HeroSection";
import ApproachSection from "./components/ApproachSection";
import IdeaBanner from "./components/IdeaBanner";
import KeyProgramsSection from "./components/KeyProgramsSection";
import TeamsRoleSection from "./components/TeamsRoleSection";
import GuestEngagementSection from "./components/GuestEngagementSection";
import ImpactTransparencySection from "./components/ImpactTransparencySection";
import CommunitySpotlightsSection from "./components/CommunitySpotlightsSection";
import GetInvolvedSection from "./components/GetInvolvedSection";
import DisclaimerSection from "./components/DisclaimerSection";

export default function CommunityEngagementPage() {
  return (
    <main className="w-full min-h-screen overflow-x-hidden bg-white font-['Inter',_sans-serif]">
      <HeroSection />
      <ApproachSection />
      <IdeaBanner />
      <KeyProgramsSection />
      <TeamsRoleSection />
      <GuestEngagementSection />
      <ImpactTransparencySection />
      <CommunitySpotlightsSection />
      <GetInvolvedSection />
      <DisclaimerSection />
    </main>
  );
}
