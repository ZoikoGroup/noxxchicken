import FaqHero from './components/FaqHero';
import QuickAnswers from './components/QuickAnswers';
import FAQCategories from './components/FAQCategories';
import RegionalSupport from './components/RegionalSupport';
import StillNeedHelp from './components/StillNeedHelp';

export default function FAQPage() {
  return (
    <main className="min-h-screen bg-slate-50">
      <FaqHero />
      <QuickAnswers />
      <FAQCategories />
      <RegionalSupport />
      <StillNeedHelp />
    </main>
  );
}