import React from "react";
import CateringHero from "./components/CateringHero";
import CateringConfigurator from "./components/CateringConfigurator";
import PopularCateringPackages from "./components/PopularCateringPackages";
import EventConciergeAssistant from "./components/EventConciergeAssistant";
import TrustedByEvents from "./components/TrustedByEvents";
import PreviewYourEventSetup from "./components/PreviewYourEventSetup";
import CorporateAndRewards from "./components/CorporateAndRewards";
import ReadyToCaterSection from "./components/ReadyToCaterSection";

export default function CateringPage() {
  return (
    <main className="w-full min-h-screen overflow-x-hidden bg-[#FFF8F0]">
      <CateringHero />
      <CateringConfigurator />
      <PopularCateringPackages />
      <EventConciergeAssistant />
      <TrustedByEvents />
      <PreviewYourEventSetup />
      <CorporateAndRewards />
      <ReadyToCaterSection />
    </main>
  );
}