import React from 'react';
import NutritionHero from './components/NutritionHero';
import BrowseMenu from "./components/BrowseMenu";
import NutritionFacts from './components/NutritionFacts';
import AllergenInformation from './components/AllergenInformation';
import DietaryPreferences from './components/DietaryPreferences';
import CertificationsStandards from './components/CertificationsStandards';
import CulinaryQuote from './components/CulinaryQuote';

export default function Home() {
  return (
    <main className="min-h-screen bg-white selection:bg-emerald-500/10 selection:text-emerald-600">
      {/* Hero & Search Section */}
      <NutritionHero />

      {/* Menu Categories Filter */}
      <BrowseMenu />

      {/* Primary Nutrition Breakdown */}
      <NutritionFacts />

      {/* Safety & Dietary Disclosures */}
      <section className="bg-slate-50/50 py-12 md:py-20">
        <div className="mx-auto max-w-7xl space-y-16 px-4 sm:px-6 lg:px-8">
          <AllergenInformation />
          <DietaryPreferences />
        </div>
      </section>

      {/* Quality Standards & Brand Trust */}
      <CertificationsStandards />

      {/* Chef & Culinary Team Statement */}
      <CulinaryQuote />
    </main>
  );
}