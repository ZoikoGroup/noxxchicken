import PartnershipHero from './components/PartnershipHero';
import WhyPartner from './components/WhyPartner';
import PartnershipJourney from './components/PartnershipJourney';
import PartnershipHighlights from './components/PartnershipHighlights';
import SubmitProposal from './components/SubmitProposal';

export default function PartnershipPage() {
  return (
    <main className="min-h-screen w-full bg-[#FFF8F0] overflow-x-hidden">
      {/* 1. Hero Section */}
      <PartnershipHero />

      {/* 2. Why Partner With Noxx Section */}
      <WhyPartner />

      {/* 3. Partnership Journey Section */}
      <PartnershipJourney />

      {/* 4. Current Partnership Highlights Section */}
      <PartnershipHighlights />

      {/* 5. Submit Proposal Form Section */}
      <SubmitProposal />
    </main>
  );
}
