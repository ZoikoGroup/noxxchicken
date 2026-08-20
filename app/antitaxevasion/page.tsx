import React from 'react';
import AntiTaxEvasion from './components/AntiTaxEvasion';
import LegalGovernanceAlignment from './components/LegalGovernanceAlignment';
import CorePrinciples from './components/CorePrinciples';

export default function LegalNoticesPage() {
  return (
    <main className="min-h-screen bg-white font-['Inter'] overflow-x-hidden">
      {/* Anti Tax Evasion Section */}
      <AntiTaxEvasion />

      {/* Legal & Governance Alignment Section */}
      <LegalGovernanceAlignment />

      {/* Core Principles Section */}
      <CorePrinciples />
    </main>
  );
}