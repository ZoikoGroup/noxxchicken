"use client";

import React from "react";

interface ContactCard {
  id: string;
  title: string;
  email: string;
  description: React.ReactNode;
}

const contactCards: ContactCard[] = [
  {
    id: "general",
    title: "General Corporate",
    email: "info@noxxchicken.com",
    description: (
      <>
        General corporate communications and information
        <br />
        requests
      </>
    ),
  },
  {
    id: "media",
    title: "Media Relations",
    email: "press@noxxchicken.com",
    description: (
      <>
        Press inquiries, interview requests, and media
        <br />
        coordination
      </>
    ),
  },
  {
    id: "investor",
    title: "Investor Relations",
    email: "investors@noxxchicken.com",
    description: (
      <>
        Investment opportunities and financial
        <br />
        communications
      </>
    ),
  },
];

export default function DirectContactInfo() {
  return (
    <section className="w-full bg-white py-12 md:py-20 px-4 md:px-8                      ">
      <div className="max-w-[1360px] mx-auto flex flex-col items-center">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mb-12">
          <h2 className="text-[#333333] text-3xl font-semibold leading-10">
            Direct Contact Information
          </h2>
          {/* Subtitle - Italicized */}
          <p className="text-[#666666] text-base font-normal italic leading-6 mt-2">
            Limited direct contacts for urgent matters - most inquiries should use our secure form above
          </p>
        </div>

        {/* Contact Cards Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 w-full max-w-[1240px] justify-center">
          {contactCards.map((card) => (
            <div
              key={card.id}
              className="bg-white rounded-xl p-8 shadow-[0px_4px_20px_0px_rgba(0,0,0,0.10)] border-t-4 border-[#E31E24] flex flex-col items-center text-center transition-transform duration-200 hover:-translate-y-1"
            >
              <h3 className="text-[#E31E24] text-2xl font-bold leading-8 mb-2">
                {card.title}
              </h3>
              
              <a
                href={`mailto:${card.email}`}
                className="text-[#E31E24] text-lg font-semibold leading-7 mb-4 hover:underline transition-all"
              >
                {card.email}
              </a>

              <p className="text-[#666666] text-sm font-normal leading-6">
                {card.description}
              </p>
            </div>
          ))}
        </div>

      </div>
    </section>
  );
}