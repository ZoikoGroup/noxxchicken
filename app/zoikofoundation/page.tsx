import React from "react";
import FoundationHero from "./components/FoundationHero";
import OurFoundation from "./components/OurFoundation";
import DonateBanner from "./components/DonateBanner";
import FocusAreas from "./components/FocusAreas";
import EarlyInitiatives from "./components/EarlyInitiatives";
import FundingGovernance from "./components/FundingGovernance";
import GetInvolved from "./components/GetInvolved";

export default function ZoikoFoundationPage() {
  return (
    <main className="w-full min-h-screen overflow-x-hidden bg-white font-['Inter',_sans-serif]">
      {/* 1. Hero */}
      <FoundationHero />

      {/* 2. Our Foundation */}
      <OurFoundation />

      {/* 3. Donate Banner */}
      <DonateBanner />

      {/* 4. Our Focus Areas */}
      <FocusAreas />

      {/* 5. Early Initiatives */}
      <EarlyInitiatives />

      {/* 6. Funding & Governance */}
      <FundingGovernance />

      {/* 7. Get Involved */}
      <GetInvolved />
    </main>
  );
}
