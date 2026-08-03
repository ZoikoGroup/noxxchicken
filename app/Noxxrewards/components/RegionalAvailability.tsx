"use client";

import React, { useState } from "react";

export default function RegionalAvailability() {
  const [activeTab, setActiveTab] = useState("USA");

  const regionData = {
    USA: {
      title: "United States",
      description:
        "Full digital rewards program with earning and redemption capabilities.",
      tags: ["Digital Earning", "Digital Redemption", "Mobile Notifications"],
    },
    "UK/EU": {
      title: "UK & Europe",
      description:
        "Rewards program expanding soon across key European locations.",
      tags: ["Digital Earning", "Digital Redemption"],
    },
    Caribbean: {
      title: "Caribbean Region",
      description:
        "In-store scanning available with digital rewards rolling out.",
      tags: ["In-Store Scanning", "Digital Earning"],
    },
  };

  const currentRegion = regionData[activeTab as keyof typeof regionData];

  return (
    <section className="w-full bg-[#FFF8F0] py-16 px-6                          flex flex-col items-center">
      <div className="w-full max-w-[1440px] flex flex-col items-center gap-10">
        {/* Section Heading */}
        <h2 className="text-red-600 text-3xl font-semibold text-center leading-[51.20px]">
          Regional Availability
        </h2>

        {/* Region Tabs */}
        <div className="flex items-center gap-[18px]">
          <button
            onClick={() => setActiveTab("USA")}
            className={`px-6 py-2.5 rounded-md text-base font-medium transition-colors ${
              activeTab === "USA"
                ? "bg-red-600 text-white"
                : "bg-white text-black hover:bg-neutral-100"
            }`}
          >
            USA
          </button>
          <button
            onClick={() => setActiveTab("UK/EU")}
            className={`px-6 py-2.5 rounded-md text-base font-medium transition-colors ${
              activeTab === "UK/EU"
                ? "bg-red-600 text-white"
                : "bg-white text-black hover:bg-neutral-100"
            }`}
          >
            UK/EU
          </button>
          <button
            onClick={() => setActiveTab("Caribbean")}
            className={`px-6 py-2.5 rounded-md text-base font-medium transition-colors ${
              activeTab === "Caribbean"
                ? "bg-red-600 text-white"
                : "bg-white text-black hover:bg-neutral-100"
            }`}
          >
            Caribbean
          </button>
        </div>

        {/* Region Card */}
        <div className="w-full max-w-[600px] min-h-[208px] bg-white rounded-xl shadow-[0px_5px_20px_0px_rgba(0,0,0,0.10)] p-[40px] flex flex-col items-center text-center justify-between gap-6">
          <div className="flex flex-col items-center gap-2">
            <h3 className="text-zinc-800 text-2xl font-semibold leading-9">
              {currentRegion.title}
            </h3>
            <p className="text-zinc-800 text-base font-normal leading-6 max-w-[494px]">
              {currentRegion.description}
            </p>
          </div>

          {/* Tags */}
          <div className="flex flex-wrap justify-center gap-3">
            {currentRegion.tags.map((tag, idx) => (
              <div
                key={idx}
                className="px-[25px] py-[7px] bg-[#D4EDDA] rounded-[20px] flex items-center justify-center"
              >
                <span className="text-[#155724] text-sm font-medium leading-6">
                  {tag}
                </span>
              </div>
            ))}
          </div>
        </div>

        {/* Phase 2 Banner */}
        <div className="w-full bg-[#E8F4FD] rounded-lg py-5 px-6 text-center flex items-center justify-center">
          <p className="text-zinc-800 text-base leading-6">
            <span className="font-bold">Phase 2:</span>
            <span className="font-normal">
              {" "}
              One global account that works across all Noxx regions worldwide.
            </span>
          </p>
        </div>
      </div>
    </section>
  );
}