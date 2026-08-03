import React from 'react';
import FranchiseHero from "./components/FranchiseHeroBanner";
import LegalFoundation from './components/LegalFoundation';
import PubliclyDisclosedInfo from './components/PubliclyDisclosedInfo';
import EthicsAndCompliance from './components/EthicsAndCompliance';
import ApplicationProcess from './components/ApplicationProcess';
import FranchiseCTA from './components/FranchiseCTA';

export default function FranchiseDisclosurePage() {
  return (
    <main className="min-h-screen bg-[#FFFBF7]">
      {/* 1. Header Hero Banner */}
      <FranchiseHero />

      {/* 2. Legal Foundation Section */}
      <LegalFoundation />

      {/* 3. Publicly Disclosed Information Accordion Section */}
      <PubliclyDisclosedInfo />

      {/* 4. Ethics & Compliance 4-Card Grid Section */}
      <EthicsAndCompliance />

      {/* 5. Franchise Application Process Timeline Section */}
      <ApplicationProcess />

      {/* 6. Call To Action & Contact Section */}
      <FranchiseCTA />
    </main>
  );
}