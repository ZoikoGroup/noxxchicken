import React from "react";
import OpportunityHero from "./components/OpportunityHero";
import OurMission from "./components/OurMission";
import EducationalJourneyBanner from "./components/EducationalJourneyBanner";
import OurPrograms from "./components/OurPrograms";
import ScholarshipProcess from "./components/ScholarshipProcess";
import GetInvolved from "./components/GetInvolved";
import TransparencyAccountability from "./components/TransparencyAccountability";
import MeetOurScholars from "./components/MeetOurScholars";
import SpreadTheWord from "./components/SpreadTheWord";

export default function ScholarshipPage() {
  return (
    <main className="min-h-screen bg-white">
      <OpportunityHero />
      <OurMission />
      <EducationalJourneyBanner />
      <OurPrograms />
      <ScholarshipProcess />
      <GetInvolved />
      <TransparencyAccountability />
      <MeetOurScholars />
      <SpreadTheWord />
    </main>
  );
}