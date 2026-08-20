// components/KeyProgramsSection.tsx
import React from "react";

const programs = [
  {
    emoji: "🍲",
    title: "Food Support & Relief",
    description:
      "Partnering with food banks, shelters, and emergency relief providers to ensure no one goes hungry.",
    bullets: [
      { icon: "🏪", text: "Partnering with food banks and shelters" },
      { icon: "🥘", text: "Surplus meal donations in U.S. and UK pilot regions" },
    ],
    stat: "25,000+",
    statLabel: "Meals donated",
  },
  {
    emoji: "🎓",
    title: "Youth & Education",
    description:
      "Promoting nutrition, healthy eating, and entrepreneurship among young people.",
    bullets: [
      {
        icon: "🏫",
        text: '"Noxx Days" in schools promoting nutrition and entrepreneurship',
      },
      {
        icon: "🤝",
        text: "Partnerships with youth mentorship groups in Caribbean markets",
      },
    ],
    stat: "500+",
    statLabel: "Youth reached",
  },
  {
    emoji: "🎭",
    title: "Cultural Engagement",
    description:
      "Sponsoring and supporting events that celebrate our rich cultural heritage.",
    bullets: [
      {
        icon: "🎉",
        text: "Sponsorship of Caribbean carnivals and Afro-European festivals",
      },
      {
        icon: "🍛",
        text: "Food sponsorship programs for diaspora arts events",
      },
    ],
    stat: "30",
    statLabel: "Events supported",
  },
  {
    emoji: "🏘️",
    title: "Neighborhood Partnerships",
    description:
      "Direct investment in grassroots community projects and local causes.",
    bullets: [
      { icon: "💰", text: "Micro-grants for grassroots community projects" },
      {
        icon: "🌙",
        text: 'Franchise-led "Give-Back Nights" supporting local causes',
      },
    ],
    stat: "15",
    statLabel: "Projects funded",
  },
];

export default function KeyProgramsSection() {
  return (
    <section className="w-full bg-white">
      <div className="max-w-[1440px] mx-auto px-6 lg:px-10 pt-12 pb-14">
        <h2 className="text-[32px] font-semibold leading-[41.6px] text-[#333333] text-center">
          Key Programs
        </h2>
        <div className="mt-8 grid grid-cols-1 md:grid-cols-2 xl:grid-cols-4 gap-8">
          {programs.map((program) => (
            <div
              key={program.title}
              className="flex flex-col rounded-2xl border border-[#FFF8F0] bg-[#FFF8F0] px-5 pt-6 pb-5"
            >
              <span className="text-5xl leading-[76.8px]" aria-hidden="true">
                {program.emoji}
              </span>
              <h3 className="text-[23px] font-bold leading-[32.2px] text-[#E31E24]">
                {program.title}
              </h3>
              <p className="mt-2 text-[15px] leading-6 text-[#666666]">
                {program.description}
              </p>
              <div className="mt-6 flex flex-col gap-5">
                {program.bullets.map((bullet) => (
                  <div key={bullet.text} className="flex items-start gap-3">
                    <span
                      className="text-[35px] leading-[25.6px] shrink-0"
                      aria-hidden="true"
                    >
                      {bullet.icon}
                    </span>
                    <p className="text-sm leading-[22.4px] text-[#666666]">
                      {bullet.text}
                    </p>
                  </div>
                ))}
              </div>
              <div className="mt-auto pt-5 border-t border-[#E5E5E5]">
                <p className="text-[28px] font-bold leading-[38.4px] text-[#E31E24]">
                  {program.stat}
                </p>
                <p className="text-[17px] font-semibold leading-[19.2px] text-[#666666]">
                  {program.statLabel}
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
