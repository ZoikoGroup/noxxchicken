// components/CommunitySpotlightsSection.tsx
import React from "react";

const spotlights = [
  {
    tag: "Youth Program",
    title: "Entrepreneurship Workshop Success",
    description:
      "25 young entrepreneurs learned business basics through our partnership with the Community Leaders Network.",
    meta: ["❤️ 156 reactions", "📤 19 shares"],
  },
  {
    tag: "Cultural Event",
    title: "Caribbean Heritage Festival",
    description:
      "Proud to sponsor London's largest Caribbean cultural celebration, serving 2,000 festival-goers.",
    meta: ["❤️ 312 reactions", "📤 67 shares"],
  },
  {
    tag: "Community Impact",
    title: "Brooklyn Food Drive: 5,000 Meals in One Weekend",
    description:
      "How our Brooklyn location partnered with local food banks to address weekend hunger in the community.",
    meta: ["❤️ 234 reactions", "💬 45 comments", "📤 28 shares"],
  },
];

const socialButtons = [
  { label: "Instagram", bg: "#E4405F" },
  { label: "Facebook", bg: "#1877F2" },
  { label: "Twitter", bg: "#1DA1F2" },
  { label: "LinkedIn", bg: "#0077B5" },
];

export default function CommunitySpotlightsSection() {
  return (
    <section className="w-full bg-white">
      <div className="max-w-[1440px] mx-auto px-6 lg:px-10 pt-12 pb-14">
        <h2 className="text-[32px] font-semibold leading-[41.6px] text-[#333333] text-center">
          Community Spotlights
        </h2>

        <div className="mt-8 grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-6">
          {spotlights.map((spotlight) => (
            <div
              key={spotlight.title}
              className="flex flex-col rounded-2xl border border-[#FFF8F0] bg-[#FFF8F0] overflow-hidden"
            >
              {/* Image placeholder area */}
              <div className="h-[200px] w-full bg-gradient-to-br from-[#5C5C5C] to-[#2E2E2E]" />
              <div className="flex flex-col p-6">
                <span className="inline-flex self-start items-center rounded-xl bg-[#E31E24] px-3 py-1.5 text-xs font-semibold leading-[19.2px] text-white">
                  {spotlight.tag}
                </span>
                <h3 className="mt-4 text-lg font-bold leading-[25.2px] text-[#333333]">
                  {spotlight.title}
                </h3>
                <p className="mt-2 text-sm leading-[22.4px] text-[#666666]">
                  {spotlight.description}
                </p>
                <div className="mt-5 flex flex-wrap gap-4 text-xs leading-[19.2px] text-[#999999]">
                  {spotlight.meta.map((item) => (
                    <span key={item}>{item}</span>
                  ))}
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Social media banner */}
        <div className="mt-10 flex flex-col items-center rounded-2xl bg-[#FFF8F0] px-6 py-10 text-center">
          <h3 className="text-[23px] font-bold leading-[32.2px] text-[#E31E24]">
            #NoxxInTheCommunity
          </h3>
          <p className="mt-2 max-w-[640px] text-[15px] leading-6 text-[#666666]">
            Follow our community engagement on social media and share your own
            experiences.
          </p>
          <div className="mt-6 flex flex-wrap items-center justify-center gap-3">
            {socialButtons.map((button) => (
              <a
                key={button.label}
                href="#"
                className="inline-flex h-[45px] items-center justify-center rounded-lg border border-[#DDDDDD] px-6 text-[15px] font-semibold leading-[18px] text-white hover:opacity-90 transition-opacity"
                style={{ backgroundColor: button.bg }}
              >
                {button.label}
              </a>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
