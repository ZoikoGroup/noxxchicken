import React from 'react';
import CareersHero from './components/CareersHero';
import CareerPathways from './components/CareerPathways';
import StartupSpiritSection from './components/StartupSpiritSection';
import EmployeeSpotlights from './components/EmployeeSpotlights';
import FindYourRoleSection from './components/FindYourRoleSection';

export default function Home() {
  return (
    <main className="min-h-screen bg-white">
      {/* Hero Section */}
      <CareersHero />

      {/* Career Pathways Section */}
      <CareerPathways />

      {/* Startup Spirit & Global Future Section */}
      <StartupSpiritSection />

      {/* Employee Spotlights Section */}
      <EmployeeSpotlights />

      {/* Find Your Perfect Role Section */}
      <FindYourRoleSection />
    </main>
  );
}