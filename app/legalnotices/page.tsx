import React from 'react';
import Hero from './components/Hero';
import OwnershipAndIP from './components/OwnershipAndIP';
import UseOfWebsiteAndApp from './components/UseOfWebsiteAndApp';
import ThirdPartyServices from './components/ThirdPartyServices';
import LimitationOfLiability from './components/LimitationOfLiability';
import JurisdictionAndGoverningLaw from './components/JurisdictionAndGoverningLaw';
import UpdatesToLegalNotices from './components/UpdatesToLegalNotices';
import CookiePolicy from './components/CookiePolicy';
import Disclaimer from './components/Disclaimer';

export default function LegalNoticesPage() {
  return (
    <main className="min-h-screen bg-white font-['Inter'] overflow-x-hidden">
      {/* Hero Section */}
      <Hero />

      {/* Ownership & Intellectual Property Section */}
      <OwnershipAndIP />

      {/* Use of Website & App Section */}
      <UseOfWebsiteAndApp />

      {/* Third-Party Services & Links Section */}
      <ThirdPartyServices />

      {/* Limitation of Liability Section */}
      <LimitationOfLiability />

      {/* Jurisdiction & Governing Law Section */}
      <JurisdictionAndGoverningLaw />

      {/* Updates to Legal Notices Section */}
      <UpdatesToLegalNotices />

      {/* Cookie Policy & Related Policies Section */}
      <CookiePolicy />

      {/* Disclaimer Section */}
      <Disclaimer />
    </main>
  );
}