import React from "react";
import Image from "next/image";

interface Chip {
  text: string;
  width: string;
}

interface FocusCard {
  image: string;
  alt: string;
  title: React.ReactNode;
  description: React.ReactNode;
  chipRows: Chip[][];
}

const focusCards: FocusCard[] = [
  {
    image: "/foodd.png",
    alt: "Food Security",
    title: "Food Security",
    description: (
      <>
        Hunger relief, meal donations, and
        <br />
        food resilience programs to ensure
        <br />
        no one goes without basic
        <br />
        nutrition.
      </>
    ),
    chipRows: [
      [{ text: "Surplus food drives", width: "w-36" }],
      [{ text: "Community kitchens", width: "w-36" }],
      [{ text: "Emergency relief", width: "w-32" }],
    ],
  },
  {
    image: "/00.png",
    alt: "Youth & Education",
    title: "Youth & Education",
    description: (
      <>
        Scholarships, mentorship, skills
        <br />
        training, and digital literacy
        <br />
        programs to empower the next
        <br />
        generation.
      </>
    ),
    chipRows: [
      [{ text: "Educational scholarships", width: "w-44" }],
      [{ text: "Mentorship programs", width: "w-36" }],
      [{ text: "Digital skills training", width: "w-36" }],
    ],
  },
  {
    image: "/mask.png",
    alt: "Cultural Empowerment",
    title: (
      <>
        Cultural
        <br />
        Empowerment
      </>
    ),
    description: (
      <>
        Supporting diaspora heritage, arts,
        <br />
        and cultural festivals to preserve
        <br />
        and celebrate diverse
        <br />
        communities.
      </>
    ),
    chipRows: [
      [
        { text: "Cultural festivals", width: "w-32" },
        { text: "Arts programs", width: "w-28" },
      ],
      [{ text: "Heritage preservation", width: "w-36" }],
    ],
  },
  {
    image: "/+.png",
    alt: "Health & Wellbeing",
    title: "Health & Wellbeing",
    description: (
      <>
        Partnerships with Zoiko Healthcare
        <br />
        to expand access to essential
        <br />
        health programs and wellness
        <br />
        initiatives.
      </>
    ),
    chipRows: [
      [{ text: "Health screenings", width: "w-32" }],
      [{ text: "Wellness programs", width: "w-32" }],
      [{ text: "Healthcare access", width: "w-32" }],
    ],
  },
  {
    image: "/plant.png",
    alt: "Sustainability & Innovation",
    title: (
      <>
        Sustainability &amp;
        <br />
        Innovation
      </>
    ),
    description: (
      <>
        Eco-packaging pilots, climate
        <br />
        initiatives, and green innovation to
        <br />
        protect our planet for future
        <br />
        generations.
      </>
    ),
    chipRows: [
      [
        { text: "Green packaging", width: "w-32" },
        { text: "Climate projects", width: "w-28" },
      ],
      [{ text: "Innovation labs", width: "w-28" }],
    ],
  },
];

export default function FocusAreas() {
  return (
    <section className="w-full bg-white">
      <div className="max-w-[1440px] mx-auto px-6 lg:px-10 pt-14 pb-20">
        <h2 className="text-center text-[#333333] text-3xl font-semibold leading-10">
          Our Focus Areas
        </h2>

        <div className="mt-8 flex flex-wrap justify-center gap-x-9 gap-y-[72px]">
          {focusCards.map((card) => (
            <div
              key={card.alt}
              className="w-80 h-96 bg-[#FFF8F0] rounded-2xl outline outline-1 outline-offset-[-1px] outline-[#F5F5F5] flex flex-col items-center text-center px-6 pt-[38px] pb-6"
            >
              <Image
                src={card.image}
                alt={card.alt}
                width={48}
                height={48}
                className="h-12 w-12 object-contain"
              />
              <h3 className="mt-4 text-[#E31E24] text-2xl font-bold leading-8">
                {card.title}
              </h3>
              <p className="mt-3 text-[#666666] text-base font-normal leading-6">
                {card.description}
              </p>
              <div className="mt-[18px] flex flex-col items-center gap-[7px]">
                {card.chipRows.map((row, rowIndex) => (
                  <div
                    key={rowIndex}
                    className="flex items-center justify-center gap-[2px]"
                  >
                    {row.map((chip) => (
                      <span
                        key={chip.text}
                        className={`inline-flex h-7 ${chip.width} items-center justify-center rounded-xl bg-[#FF8C00] text-white text-xs font-medium leading-5 whitespace-nowrap`}
                      >
                        {chip.text}
                      </span>
                    ))}
                  </div>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
