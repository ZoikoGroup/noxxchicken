import HeroSection from './components/HeroSection';
import TimelineSection from './components/TimelineSection';
import LeadershipSection from './components/LeadershipSection';
import FlavorPhilosophySection from './components/FlavorPhilosophySection';
import WhatDrivesUsSection from './components/WhatDrivesUsSection';
import RecognitionImpactSection from './components/RecognitionImpactSection';
import StoryCTASection from './components/StoryCTASection';

export default function Home() {
  return (
    <main className="min-h-screen bg-white">
      <HeroSection />
      <TimelineSection />
      <LeadershipSection />
      <FlavorPhilosophySection />
      <WhatDrivesUsSection />
      <RecognitionImpactSection />
      <StoryCTASection />
    </main>
  );
}