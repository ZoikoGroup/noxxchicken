import React from 'react';
import SustainibilityHero from './components/SustainibilityHero';
import FocusAreas from './components/FocusAreas';
import WhatWeAreDoingNow from './components/WhatWeAreDoingNow';
import OurRoadmap from './components/OurRoadmap';
import RegionalFocus from './components/RegionalFocus';
import PartnershipsAndAlignment from './components/PartnershipsAndAlignment';
import GetInvolved from './components/GetInvolved';

export default function SustainibilityPage() {
  return (
    <main className="min-h-screen bg-white">
      <SustainibilityHero />
      <FocusAreas />
      <WhatWeAreDoingNow />
      <OurRoadmap />
      <RegionalFocus />
      <PartnershipsAndAlignment />
      <GetInvolved />
    </main>
  );
}