import React from "react";
import TermsHero from "./components/TermsHero";
import TermsSummary from "./components/TermsSummary";

export default function FindStorePage() {
  return (
    <main className="min-h-screen bg-white">
      <TermsHero />
      <TermsSummary />
    </main>
  );
}