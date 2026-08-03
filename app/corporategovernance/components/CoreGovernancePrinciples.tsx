"use client";

import React from "react";
import Image from "next/image";

export default function CoreGovernancePrinciples() {
  const principles = [
    {
      icon: "/rise.png",
      alt: "Accountability",
      title: "Accountability",
      description: (
        <>
          Transparent decision-making<br />
          aligned with Zoiko Group<br />
          standards.
        </>
      ),
    },
    {
      icon: "/diamond.png",
      alt: "Integrity",
      title: "Integrity",
      description: (
        <>
          Ethical conduct embedded in<br />
          operations, partnerships, and<br />
          franchising.
        </>
      ),
    },
    {
      icon: "/weight.png",
      alt: "Compliance",
      title: "Compliance",
      description: (
        <>
          Adherence to food safety, labor,<br />
          tax, and corporate laws across all<br />
          regions.
        </>
      ),
    },
    {
      icon: "/plant.png",
      alt: "Sustainability & Responsibility",
      title: "Sustainability & Responsibility",
      description: (
        <>
          Governance aligned with long-term<br />
          environmental and social impact<br />
          goals.
        </>
      ),
    },
  ];

  return (
    <section className="w-full max-w-[1360px] mx-auto px-4 pt-16 pb-12 flex flex-col items-center">
      {/* Section Title */}
      <h2 className="text-[#E31E24] text-3xl font-semibold      leading-[51.20px] text-center mb-10">
        Core Governance Principles
      </h2>

      {/* Grid Container matching Figma layout */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 w-full">
        {principles.map((item, index) => (
          <div
            key={index}
            className="w-full h-80 bg-[#FFF8F0] rounded-xl outline outline-2 outline-offset-[-2px] outline-[#FFBA6D] pt-[36px] px-6 pb-6 flex flex-col items-center text-center justify-start relative shadow-sm"
          >
            {/* Icon Image */}
            <div className="w-12 h-12 relative mb-4 flex items-center justify-center">
              <Image
                src={item.icon}
                alt={item.alt}
                width={48}
                height={48}
                className="object-contain"
              />
            </div>

            {/* Title */}
            <h3 className="text-[#333333] text-2xl font-bold      leading-9 mb-2">
              {item.title}
            </h3>

            {/* Description with precise line breaks */}
            <div className="text-[#333333] text-base font-normal      leading-6">
              {item.description}
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}