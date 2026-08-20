import React from "react";
import CookiePolicy from "./components/CookiePolicy";
import OurCommitment from "./components/OurCommitment";
import WhatCanBeReported from './components/WhatCanBeReported';
import HowToReport from './components/HowToReport';
import InvestigationProcess from './components/InvestigationProcess';
import ProtectionAndConfidentiality from './components/ProtectionAndConfidentiality';
import GlobalComplianceAlignment from './components/GlobalComplianceAlignment';
import ReadyToReport from './components/ReadyToReport';
import Disclaimer from './components/Disclaimer';

export default function whistleblowingpolicyPage() {
  return (
    <main className="min-h-screen bg-white">
      <CookiePolicy />
      <OurCommitment />
      <WhatCanBeReported />
      <HowToReport />
      <InvestigationProcess />
      <ProtectionAndConfidentiality  />
      <GlobalComplianceAlignment />
      <ReadyToReport />
      <Disclaimer />
    </main>
  );
}