import React from 'react';
import AccessibilityBanner from './components/AccessibilityBanner';
import AccessibilityCommitment from './components/AccessibilityCommitment';
import PhysicalAccessibility from './components/PhysicalAccessibility';
import ContinuousImprovement from './components/ContinuousImprovement';
import ReportingBarriers from './components/ReportingBarriers';
import AccessibilityCompliance from './components/AccessibilityCompliance';

export default function AccessibilityPage() {
  return (
    <main className="min-h-screen bg-[#FFFBF7] pb-16">
      {/* 1. Gradient Accessibility Header Banner */}
      <AccessibilityBanner />

      {/* 2. Framework Guidelines & Commitment Details Block */}
      <AccessibilityCommitment />

      {/* 3. Restaurant & Physical Accessibility Block */}
      <PhysicalAccessibility />

      {/* 4. Periodic Reviews & Continuous Improvement Block */}
      <ContinuousImprovement />

      {/* 5. SLA Notice & Reporting Barrier Support Channels */}
      <ReportingBarriers />

      {/* 6. Legal Framework & WCAG / ADA Compliance Footer Statement */}
      <AccessibilityCompliance />
    </main>
  );
}