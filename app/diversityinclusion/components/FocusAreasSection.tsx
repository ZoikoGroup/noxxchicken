import React from "react";
import Image from "next/image";

const FOCUS_AREAS = [
  {
    icon: "/bag.png",
    alt: "Shopping bag icon",
    title: "Workplace Diversity",
    description: (
      <>
        Recruit, retain, and promote people
        <br />
        from all walks of life, ensuring our
        <br />
        team reflects the communities we
        <br />
        serve.
      </>
    ),
    tags: [
      "Diverse hiring pipelines",
      "Inclusive recruitment",
      "Equal advancement opportunities",
    ],
  },
  {
    icon: "/🏫.png",
    alt: "School icon",
    title: "Inclusive Culture",
    description: (
      <>
        Train staff and franchisees on
        <br />
        equity, cultural sensitivity, and
        <br />
        respect to create welcoming
        <br />
        environments for all.
      </>
    ),
    tags: [
      "Cultural sensitivity training",
      "Bias awareness programs",
      "Inclusive leadership development",
    ],
  },
  {
    icon: "/🤝 (2).png",
    alt: "Handshake icon",
    title: "Supplier Diversity",
    description: (
      <>
        Engage minority-owned, women-
        <br />
        owned, and local small businesses
        <br />
        in our supply chain and
        <br />
        partnerships.
      </>
    ),
    tags: [
      "Minority-owned suppliers",
      "Women-owned businesses",
      "Local small businesses",
    ],
  },
  {
    icon: "/globe.png",
    alt: "Globe icon",
    title: "Community Inclusion",
    description: (
      <>
        Sponsor festivals, support cultural
        <br />
        events, and elevate
        <br />
        underrepresented voices in our
        <br />
        communities.
      </>
    ),
    tags: [
      "Cultural festival sponsorship",
      "Community event support",
      "Amplifying diverse voices",
    ],
  },
];

export default function FocusAreasSection() {
  return (
    <section className="w-full bg-white">
      <div className="max-w-[1440px] mx-auto px-6 lg:px-10 pt-14 pb-16">
        <h2 className="text-[32px] font-semibold leading-10 text-[#333333] text-center">
          Our Focus Areas
        </h2>
        <div className="mt-10 grid grid-cols-1 md:grid-cols-2 xl:grid-cols-4 gap-8 items-stretch">
          {FOCUS_AREAS.map((area) => (
            <div
              key={area.title}
              className="flex flex-col items-center rounded-2xl bg-[#FFF8F0] px-6 pt-8 pb-9 text-center"
            >
              <Image
                src={area.icon}
                alt={area.alt}
                width={48}
                height={48}
                className="w-12 h-12 object-contain"
              />
              <h3 className="mt-12 text-2xl font-bold leading-8 text-[#E31E24]">
                {area.title}
              </h3>
              <p className="mt-3 text-base font-light leading-6 text-[#666666]">
                {area.description}
              </p>
              <div className="mt-7 flex flex-col items-center gap-2.5">
                {area.tags.map((tag) => (
                  <span
                    key={tag}
                    className="inline-flex h-7 px-3 items-center justify-center rounded-xl bg-[#E31E24] text-xs font-semibold leading-5 text-white"
                  >
                    {tag}
                  </span>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
