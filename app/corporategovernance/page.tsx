import React from 'react';
import Hero from './components/Hero';
import GovernanceFramework from './components/GovernanceFramework';
import CoreGovernancePrinciples from './components/CoreGovernancePrinciples';
import StructureAndOversight from './components/StructureAndOversight';
import PoliciesAndFrameworks from './components/PoliciesAndFrameworks';
import GovernanceInAction from './components/GovernanceInAction';

export default function Page() {
  return (
    <main className="min-h-screen bg-slate-50 font-['Inter',sans-serif] text-zinc-800 antialiased overflow-x-hidden">
      {/* 1. Hero Section */}
      <Hero />

      {/* 2. Governance Framework Section */}
      <GovernanceFramework />

      {/* 3. Core Governance Principles Section */}
      <CoreGovernancePrinciples />

      {/* 4. Structure & Oversight Section */}
      <StructureAndOversight />

      {/* 5. Policies & Related Frameworks Section */}
      <PoliciesAndFrameworks />

      {/* 6. Governance in Action Section */}
      <GovernanceInAction />
    </main>
  );
}