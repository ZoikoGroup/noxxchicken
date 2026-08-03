import React from 'react';
import GovernanceHero from './components/GovernanceHero';
import GovernanceFramework from './components/GovernanceFramework';
import EthicsInAction from './components/EthicsInAction';
import PoliciesAndCodes from './components/PoliciesAndCodes';
import ComplianceOversight from './components/ComplianceOversight';
import GovernanceStats from './components/GovernanceStats';
import ReportingConcerns from './components/ReportingConcerns';

export default function GovernanceAndEthicsPage() {
  return (
    <main className="min-h-screen bg-white">
      <GovernanceHero />
      <GovernanceFramework />
      <EthicsInAction />
      <PoliciesAndCodes />
      <ComplianceOversight />
      <GovernanceStats />
      <ReportingConcerns />
    </main>
  );
}