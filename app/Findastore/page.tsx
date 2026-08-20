import NoxxHeroBanner from './components/NoxxHeroBanner';
import StoreSearchSection from './components/StoreSearch';
import StoreFilterMapSection from './components/StoreFilterMapSection';
import StoresNearYou from './components/StoresNearYou';
import LocalFlavorStories from './components/LocalFlavorStories';
import NoxxRewardsBanner from './components/NoxxRewardsBanner';
import ExperienceSection from './components/ExperienceSection';

export default function FindAStorePage() {
  return (
    <main className="w-full m-0 p-0 overflow-x-hidden min-h-screen bg-white">
      {/* 1. Full-width Hero Banner */}
      <NoxxHeroBanner />

      {/* 2. Store Search & Popular Tags Section */}
      <StoreSearchSection />

      {/* 3. Filter Sidebar & Interactive Map Section */}
      <StoreFilterMapSection />

      {/* 4. Stores Near You Cards Section */}
      <StoresNearYou />

      {/* 5. Local Flavor Stories Section */}
      <LocalFlavorStories />

      {/* 6. NoxxRewards Members Banner */}
      <NoxxRewardsBanner />

      {/* 7. Experience Before You Visit Section */}
      <ExperienceSection />
    </main>
  );
}