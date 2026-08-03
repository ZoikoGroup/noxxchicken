"use client";

import React, { useState } from "react";

interface InquiryChannel {
  id: string;
  tabLabel: string;
  title: string;
  description: React.ReactNode;
  bulletPoints: string[];
  buttonText: string;
}

const channelsData: InquiryChannel[] = [
  {
    id: "investor",
    tabLabel: "Investor Relations",
    title: "Investor Relations",
    description: (
      <>
        For investment opportunities, partnership capital, financial reporting, and
        <br className="hidden md:inline" /> shareholder communications.
      </>
    ),
    bulletPoints: [
      "Private equity and growth investment opportunities",
      "Financial performance and reporting",
      "Strategic partnership proposals",
      "Franchise investment packages",
    ],
    buttonText: "Submit Investor Inquiry",
  },
  {
    id: "media",
    tabLabel: "Media/Press",
    title: "Media & Press",
    description: (
      <>
        For press releases, brand assets, interview requests, and media coverage
        <br className="hidden md:inline" /> inquiries.
      </>
    ),
    bulletPoints: [
      "Press releases and official announcements",
      "Brand assets and media kits",
      "Executive interview requests",
      "Public relations inquiries",
    ],
    buttonText: "Submit Media Inquiry",
  },
  {
    id: "franchise",
    tabLabel: "Franchise Development",
    title: "Franchise Development",
    description: (
      <>
        For single-unit, multi-unit, and regional franchise ownership opportunities
        <br className="hidden md:inline" /> worldwide.
      </>
    ),
    bulletPoints: [
      "Franchise ownership criteria and requirements",
      "Territory availability and site selection",
      "Financial qualifications and fee structure",
      "Franchisee training and operational support",
    ],
    buttonText: "Submit Franchise Inquiry",
  },
  {
    id: "partnerships",
    tabLabel: "Partnerships & Suppliers",
    title: "Partnerships & Suppliers",
    description: (
      <>
        For vendor onboarding, supply chain integration, ingredient sourcing, and
        <br className="hidden md:inline" /> commercial partnerships.
      </>
    ),
    bulletPoints: [
      "Vendor and supplier onboarding",
      "Supply chain and logistics partnerships",
      "Ingredient sourcing and quality standards",
      "Technology and equipment vendor proposals",
    ],
    buttonText: "Submit Partnership Inquiry",
  },
  {
    id: "regulatory",
    tabLabel: "Regulatory & Compliance",
    title: "Regulatory & Compliance",
    description: (
      <>
        For governmental compliance, food safety standards, legal inquiries, and
        <br className="hidden md:inline" /> policy governance.
      </>
    ),
    bulletPoints: [
      "Governmental and municipal regulatory affairs",
      "Food safety certifications and audits",
      "Corporate governance and legal compliance",
      "Environmental and sustainability disclosures",
    ],
    buttonText: "Submit Compliance Inquiry",
  },
];

export default function InquiryChannels() {
  const [activeTab, setActiveTab] = useState<string>("investor");

  const currentChannel =
    channelsData.find((channel) => channel.id === activeTab) || channelsData[0];

  return (
    <section className="w-full bg-white py-12 md:py-20 px-4 md:px-8                                        ">
      <div className="max-w-[1360px] mx-auto flex flex-col items-center">
        
        {/* Section Header */}
        <div className="text-center max-w-2xl mb-8 md:mb-10">
          <h2 className="text-[#333333] text-3xl md:text-4xl font-semibold leading-10">
            Inquiry Channels
          </h2>
          {/* Subtitle - lighter weight (font-normal / font-light) and #666666 */}
          <p className="text-[#666666] text-base md:text-lg font-normal leading-7 mt-2">
            Select your inquiry type for tailored routing to the appropriate team
          </p>
        </div>

        {/* Tab Buttons Navigation */}
        <div className="flex flex-wrap items-center justify-center gap-3 md:gap-4 mb-8 md:mb-10 w-full max-w-[1100px]">
          {channelsData.map((tab) => {
            const isActive = activeTab === tab.id;
            return (
              <button
                key={tab.id}
                type="button"
                onClick={() => setActiveTab(tab.id)}
                className={`px-5 py-2.5 rounded-full text-sm font-medium font-['Arial'] transition-all duration-200 outline outline-2 outline-offset-[-2px] ${
                  isActive
                    ? "bg-[#E31E24] text-white outline-[#E31E24] shadow-sm font-semibold"
                    : "bg-white text-[#333333] outline-[#E0E0E0] hover:bg-neutral-50"
                }`}
              >
                {tab.tabLabel}
              </button>
            );
          })}
        </div>

        {/* Dynamic Card Content */}
        <div className="w-full max-w-[800px] bg-white rounded-xl shadow-[0px_4px_20px_0px_rgba(0,0,0,0.10)] p-6 md:p-10 transition-all duration-300">
          
          {/* Card Title */}
          <h3 className="text-[#E31E24] text-2xl font-bold leading-8 mb-3">
            {currentChannel.title}
          </h3>

          {/* Description */}
          <p className="text-[#333333] text-base md:text-lg font-normal leading-7 mb-6">
            {currentChannel.description}
          </p>

          {/* Bullet Points List */}
          <ul className="space-y-3 mb-8">
            {currentChannel.bulletPoints.map((point, index) => (
              <li key={index} className="flex items-start gap-3">
                <span className="text-[#E31E24] text-base font-bold leading-6 shrink-0">
                  →
                </span>
                <span className="text-[#666666] text-base font-normal leading-6">
                  {point}
                </span>
              </li>
            ))}
          </ul>

          {/* Action Button */}
          <div>
            <button
              type="button"
              className="w-full sm:w-auto px-6 py-3 bg-[#E31E24] text-white text-base font-semibold rounded-md transition-colors duration-150 hover:bg-[#c0171d]"
            >
              {currentChannel.buttonText}
            </button>
          </div>

        </div>

      </div>
    </section>
  );
}