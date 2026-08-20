import React from "react";
import Image from "next/image";

interface FundingCard {
  image: string;
  alt: string;
  title: string;
  items: React.ReactNode[];
}

const fundingCards: FundingCard[] = [
  {
    image: "/bag.png",
    alt: "Current Structure",
    title: "Current Structure",
    items: [
      "Seed funding from Zoiko Group Inc.",
      "Contributions from subsidiaries",
      "Guest donations & brand promotions",
      "Round-up campaigns and cause-linked sales",
    ],
  },
  {
    image: "/weight.png",
    alt: "Oversight",
    title: "Oversight",
    items: [
      (
        <>
          Managed under Zoiko Group Compliance &
          <br />
          ESG team
        </>
      ),
      "Oversight by Zoiko Group Board of Directors",
      "Transparent reporting and accountability",
      "Third-party audits planned",
    ],
  },
  {
    image: "/rocket.png",
    alt: "Future Evolution",
    title: "Future Evolution",
    items: [
      "Standalone charitable entity development",
      "Independent trustees board",
      "Enhanced governance framework",
      "Global certification alignment",
    ],
  },
];

export default function FundingGovernance() {
  return (
    <section className="w-full bg-white">
      <div className="max-w-[1440px] mx-auto px-6 lg:px-10 pt-14 pb-20">
        <h2 className="text-center text-[#333333] text-3xl font-semibold leading-10">
          Funding &amp; Governance
        </h2>

        <div className="mt-12 grid grid-cols-1 lg:grid-cols-3 gap-10 justify-items-center">
          {fundingCards.map((card) => (
            <div
              key={card.title}
              className="w-full bg-[#F9F9F9] rounded-2xl outline outline-1 outline-offset-[-1px] outline-[#F5F5F5] flex flex-col items-center text-center px-6 pt-[34px] pb-8"
            >
              <Image
                src={card.image}
                alt={card.alt}
                width={48}
                height={48}
                className="h-12 w-12 object-contain"
              />
              <h3 className="mt-[26px] text-[#E31E24] text-2xl font-bold leading-8">
                {card.title}
              </h3>
              <ul className="mt-5 w-full flex flex-col gap-[24px] text-left">
                {card.items.map((item, index) => (
                  <li key={index} className="flex items-start gap-4">
                    <Image
                      src="/green.png"
                      alt=""
                      width={16}
                      height={16}
                      className="h-4 w-4 object-contain mt-1 shrink-0"
                    />
                    <span className="text-[#666666] text-base font-normal leading-6 whitespace-nowrap">
                      {item}
                    </span>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
