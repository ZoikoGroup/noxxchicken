import React from "react";
import StrongerTogetherSection from "./components/StrongerTogetherSection";
import PartnershipPhilosophySection from "./components/PartnershipPhilosophySection";
import FeaturedEarlyPartnerships from "./components/FeaturedEarlyPartnerships";
import HowWePartnerSection from "./components/HowWePartnerSection";
import FranchiseeGuestEngagement from "./components/FranchiseeGuestEngagement";
import TransparencyAndImpactSection from "./components/TransparencyAndImpactSection";
import PartnerWithUsCTASection from "./components/PartnerWithUsCTASection";

export default function CharityPartnershipPage() {
  return (
    <main className="w-full min-h-screen overflow-x-hidden bg-[#FFF8F0]">
      {/* 1. Hero Section */}
      <StrongerTogetherSection />

      {/* 2. Core Philosophy & Priority Areas */}
      <PartnershipPhilosophySection />

      {/* 3. Featured Early Partnerships */}
      <FeaturedEarlyPartnerships />

      {/* 4. How We Partner Pillars */}
      <HowWePartnerSection />

      {/* 5. Franchisee & Guest Engagement */}
      <FranchiseeGuestEngagement />

      {/* 6. Transparency & Impact Snapshot */}
      <TransparencyAndImpactSection />

      {/* 7. Call To Action / Partner With Us */}
      <PartnerWithUsCTASection />
    </main>
  );
}