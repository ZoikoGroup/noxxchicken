// components/WhyJoinSection.tsx
import React from "react";

interface BenefitCard {
  imageSrc: string;
  imageAlt: string;
  title: string;
  description: React.ReactNode;
}

const WHY_JOIN_ITEMS: BenefitCard[] = [
  {
    imageSrc: "/spoon.png",
    imageAlt: "Flavor-Driven Culture Icon",
    title: "Flavor-Driven Culture",
    description: "We lead with taste and authenticity.",
  },
  {
    imageSrc: "/t.png",
    imageAlt: "Growth From Day One Icon",
    title: "Growth From Day One",
    description: "Training, promotions, global paths.",
  },
  {
    imageSrc: "/aero.png",
    imageAlt: "Entrepreneurial Spirit Icon",
    title: "Entrepreneurial Spirit",
    description: "Startup pace, big vision.",
  },
  {
    imageSrc: "/s.png",
    imageAlt: "Global Movement Icon",
    title: "Global Movement",
    description: (
      <>
        Join a brand scaling across USA,
        <br />
        UK, Caribbean, EU.
      </>
    ),
  },
];

export default function WhyJoinSection() {
  return (
    <section id="why-join" className="w-full bg-[#FFF8F0] py-20 px-4 md:px-8">
      <div className="max-w-[1280px] mx-auto">
        {/* Section Heading */}
        <h2 className="text-center text-[#E31E24] text-3xl md:text-4xl font-semibold                                             leading-[51.20px] mb-12">
          Why Join Noxx?
        </h2>

        {/* Feature Cards Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 justify-items-center">
          {WHY_JOIN_ITEMS.map((item, index) => (
            <div
              key={index}
              className="w-full max-w-[280px] bg-[#FFFFFF] rounded-xl shadow-[0px_5px_20px_0px_rgba(0,0,0,0.10)] pt-10 pb-8 px-4 sm:px-5 flex flex-col items-center text-center transition-transform duration-200 hover:-translate-y-1"
            >
              {/* Image Icon Container (Reduced gap by 1px to mb-[23px]) */}
              <div className="w-12 h-12 flex items-center justify-center mb-[23px] shrink-0">
                <img
                  src={item.imageSrc}
                  alt={item.imageAlt}
                  className="w-10 h-10 object-contain"
                />
              </div>

              {/* Title Header */}
              <h3 className="text-[#333333] text-xl lg:text-[22px] font-semibold                                             leading-8 mb-3 whitespace-nowrap">
                {item.title}
              </h3>

              {/* Description Paragraph */}
              <p className="text-[#333333] text-sm md:text-base font-normal                                             leading-6">
                {item.description}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}