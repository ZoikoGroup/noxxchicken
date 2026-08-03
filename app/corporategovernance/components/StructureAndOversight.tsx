"use client";

import React from "react";
import Image from "next/image";

export default function StructureAndOversight() {
  const oversightItems = [
    {
      icon: "/thunder.png",
      alt: "Day-to-Day Management",
      title: "Day-to-Day Management",
      description: "Led by Zoiko Foods Corp. Executive Team.",
      topDesc: "top-[169.80px]",
    },
    {
      icon: "/goal.png",
      alt: "Strategic Oversight",
      title: "Strategic Oversight",
      description: "Provided by Zoiko Group Board of Directors.",
      topDesc: "top-[169.80px]",
    },
    {
      icon: "/search.png",
      alt: "Oversight Functions",
      title: "Oversight Functions",
      description: (
        <>
          Audit, Ethics, and Sustainability responsibilities are<br />
          coordinated under Zoiko Group and scaled as Noxx<br />
          expands.
        </>
      ),
      topDesc: "top-[171.80px]",
    },
  ];

  return (
    <section className="w-full max-w-[1360px] mx-auto px-4 py-12 flex flex-col items-center">
      {/* Section Title */}
      <h2 className="text-[#E31E24] text-3xl font-semibold                     leading-[51.20px] text-center mb-10">
        Structure &amp; Oversight
      </h2>

      {/* Grid Container matching Figma layout */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6 w-full">
        {oversightItems.map((item, index) => (
          <div
            key={index}
            className="w-full h-72 bg-[#FFF8F0] rounded-xl outline outline-1 outline-offset-[-1px] outline-[#FFBA6D] relative shadow-sm overflow-hidden"
          >
            {/* Icon Image at top-[30px] */}
            <div className="absolute top-[30px] left-1/2 -translate-x-1/2 w-12 h-12 flex items-center justify-center">
              <Image
                src={item.icon}
                alt={item.alt}
                width={48}
                height={48}
                className="object-contain"
              />
            </div>

            {/* Title at top-[114px] */}
            <div className="absolute top-[114px] left-0 w-full px-4 text-center">
              <h3 className="text-[#333333] text-2xl font-bold                     leading-9">
                {item.title}
              </h3>
            </div>

            {/* Description top spacing increased by an additional 2px */}
            <div className={`absolute ${item.topDesc} left-0 w-full px-4 text-center text-[#333333] text-base font-normal                     leading-6`}>
              {item.description}
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}