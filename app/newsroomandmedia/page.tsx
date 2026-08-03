import React from 'react';
import MediaHero from './components/MediaHero';
import FeaturedPressReleases from './components/FeaturedPressReleases';
import MediaCoverage from './components/MediaCoverage';
import ContactMedia from './components/ContactMedia';

export default function MediaPage() {
  return (
    <main className="min-h-screen bg-white">
      <MediaHero />
      <FeaturedPressReleases />
      <MediaCoverage />
      <ContactMedia />
    </main>
  );
}