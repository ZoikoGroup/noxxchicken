import BannerSection from "./components/BannerSection";
import LocationSearchSection from "./components/LocationSearchSection";
import OrderingExperienceSection from "./components/OrderingExperienceSection";
import RewardsSection from "./components/RewardsBanner";
import TodaysSpecialsSection from "./components/TodaysSpecialsSection";
import WorldwideAvailabilitySection from "./components/Worldwide";

export default function Home() {
  return (
    <main className="w-full min-h-screen bg-zinc-50 m-0 p-0 overflow-x-hidden flex flex-col">
      {/* 1. Hero Banner Section */}
      <BannerSection />

      {/* 2. Location Search Section */}
      <LocationSearchSection />

      {/* 3. Ordering Experience Section */}
      <OrderingExperienceSection />

      {/* 4. Rewards Section */}
      <RewardsSection />

      {/* 5. Today's Specials Section */}
      <TodaysSpecialsSection />

      {/* 6. Worldwide Availability Section */}
      <WorldwideAvailabilitySection />
    </main>
  );
}