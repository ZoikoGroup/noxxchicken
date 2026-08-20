import type { Metadata } from 'next';
import SustainabilityBanner from './components/SustainabilityBanner';
import PlanetPromise from './components/PlanetPromise';
import ImpactDashboard from './components/ImpactDashboard';
import PartnershipsRecognition from './components/PartnershipsRecognition';
import TransparencyAccountability from './components/TransparencyAccountability';
import CommunityEngagement from './components/CommunityEngagement';

export const metadata: Metadata = {
  title: 'Sustainability | Noxx Chicken',
  description: 'Every meal leaves a lighter footprint. Discover our commitment to sustainable farming, packaging, and energy.',
};

export default function SustainabilityPage() {
  return (
    <main className="w-full min-h-screen bg-white overflow-x-hidden">
      <SustainabilityBanner />
      <PlanetPromise />
      <ImpactDashboard />
      <PartnershipsRecognition />
      <TransparencyAccountability />
      <CommunityEngagement />
    </main>
  );
}