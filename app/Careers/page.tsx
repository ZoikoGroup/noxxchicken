import React from 'react';
import CareersHero from './components/CareersHero';
import CareerPathways from './components/CareerPathways';
import WhyJoinSection from './components/WhyJoinSection';
import JobCategoriesSection from './components/JobCategoriesSection';
import FranchiseGrowthSection from './components/FranchiseGrowthSection';
import ApplicationProcessSection from './components/ApplicationProcessSection';
import EmployeeStoriesSection from './components/EmployeeStoriesSection';

export default function Home() {
  return (
    <main className="min-h-screen bg-white">
      {/* 1st Section: Hero */}
      <CareersHero />

      {/* 2nd Section: Startup Growth Roles */}
      <CareerPathways />

      {/* 3rd Section: Why Join Noxx? */}
      <WhyJoinSection />

      {/* 4th Section: Job Categories */}
      <JobCategoriesSection />

      {/* 5th Section: Franchise Growth Banner */}
      <FranchiseGrowthSection />

      {/* 6th Section: Application Process */}
      <ApplicationProcessSection />

      {/* 7th Section: Employee Stories */}
      <EmployeeStoriesSection />
    </main>
  );
}