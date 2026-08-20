import React from "react";
import IntegritySection from "./components/IntegritySection";
import LegalGovernanceSection from "./components/LegalGovernanceSection";
import CorePrinciplesSection from "./components/CorePrinciplesSection";
import ScopeOfPolicySection from "./components/ScopeOfPolicySection";
import ReportingWhistleblowingSection from "./components/ReportingWhistleblowingSection";
import EnforcementSection from "./components/EnforcementSection";
import TrainingAwarenessSection from "./components/TrainingAwarenessSection";
import DisclaimerSection from "./components/DisclaimerSection";

export default function AntibriberyandanticorruptionPage() {
  return (
    <main className="w-full min-h-screen overflow-x-hidden bg-white">
      <IntegritySection />
      <LegalGovernanceSection />
      <CorePrinciplesSection />
      <ScopeOfPolicySection />
      <ReportingWhistleblowingSection />
      <EnforcementSection />
      <TrainingAwarenessSection />
      <DisclaimerSection />
    </main>
  );
}