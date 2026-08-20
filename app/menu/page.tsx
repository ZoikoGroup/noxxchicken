import React from "react";
import { Inter } from "next/font/google";
import HeroSection from "./components/HeroSection";
import ExploreSection from "./components/ExploreSection";
import AINutritionistSection from "./components/AINutritionistSection";
import AIRecommendationsSection from "./components/AIRecommendationsSection";
import FullMenuSection from "./components/FullMenuSection";
import FarmToTableSection from "./components/FarmToTableSection";
import ReadyToOrderSection from "./components/ReadyToOrderSection";

const inter = Inter({ subsets: ["latin"] });

export default function MenuPage() {
  return (
    <main
      className={`${inter.className} w-full min-h-screen overflow-x-hidden bg-white`}
    >
      <HeroSection />
      <ExploreSection />
      <AINutritionistSection />
      <AIRecommendationsSection />
      <FullMenuSection />
      <FarmToTableSection />
      <ReadyToOrderSection />
    </main>
  );
}
