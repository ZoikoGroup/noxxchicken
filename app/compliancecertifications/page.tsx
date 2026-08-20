import React from 'react';
import ComplianceCertificationsHero from './components/ComplianceCertificationsHero';
import FoodSafetyQuality from './components/FoodSafetyQuality';
import LaborEthicalStandards from './components/LaborEthicalStandards';
import EnvironmentalSustainability from './components/EnvironmentalSustainability';
import GovernanceDataStandards from './components/GovernanceDataStandards';
import CertificationStatus from './components/CertificationStatus';
import GuestPartnerTransparency from './components/GuestPartnerTransparency';
import ComplianceDisclaimer from './components/ComplianceDisclaimer';

export default function Page() {
  return (
    <main className="min-h-screen bg-white">
      <ComplianceCertificationsHero />
      <FoodSafetyQuality />
      <LaborEthicalStandards />
      <EnvironmentalSustainability />
      <GovernanceDataStandards />
      <CertificationStatus />
      <GuestPartnerTransparency />
      <ComplianceDisclaimer />
    </main>
  );
}
