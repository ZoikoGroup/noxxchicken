import FlavorHero from './components/FlavorHero';
import FlavorQuiz from './components/FlavorQuiz';
import FlavorFamilies from './components/FlavorFamilies';
import FlavorCommunity from './components/FlavorCommunity';
import ScienceOfGingerFusion from './components/ScienceOfGingerFusion';
import ReadyToTasteBanner from './components/ReadyToTasteBanner';

export default function Home() {
  return (
    <main className="w-full min-h-screen overflow-x-hidden bg-white">
      <FlavorHero />
      <FlavorQuiz />
      <FlavorFamilies />
      <FlavorCommunity />
      <ScienceOfGingerFusion />
      <ReadyToTasteBanner />
    </main>
  );
}