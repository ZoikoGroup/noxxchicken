import CorporateHero from "./components/CorporateHero";
import CorporateOffices from "./components/CorporateOffices";
import InquiryChannels from "./components/InquiryChannels";
import SubmitCorporateInquiry from "./components/SubmitCorporateInquiry";
import DirectContactInfo from "./components/DirectContactInfo";
import RegulatoryCompliance from "./components/RegulatoryCompliance";

export default function Page() {
  return (
    <main className="min-h-screen bg-white">
      <CorporateHero />
      <CorporateOffices />
      <InquiryChannels />
      <SubmitCorporateInquiry />
      <DirectContactInfo />
      <RegulatoryCompliance />
    </main>
  );
}