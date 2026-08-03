import BannerSection from "./components/BannerSection";
import JoinFreeNow from "./components/JoinFreeNow";
import HowItWorks from "./components/HowItWorks";
import EarnPointsEverywhere from "./components/EarnPointsEverywhere";
import RegionalAvailability from "./components/RegionalAvailability";

export default function NoxxRewardsPage() {
  return (
    <main className="min-h-screen bg-white overflow-x-hidden">
      <BannerSection />
      <JoinFreeNow />
      <HowItWorks />
      <EarnPointsEverywhere />
      <RegionalAvailability />
    </main>
  );
}