// components/EmployeeStoriesSection.tsx
import React from "react";

interface Testimonial {
  id: number;
  quote: React.ReactNode;
  author: string;
}

const TESTIMONIALS: Testimonial[] = [
  {
    id: 1,
    quote: (
      <em>
        I joined as a Sales Exec in Miami — today I&apos;m a Franchise Territory
        <br />
        Manager for the East Coast.
      </em>
    ),
    author: "- Sarah M.",
  },
  {
    id: 2,
    quote: (
      <em>
        I started in the kitchen in Kingston — today I&apos;m training new store
        <br />
        managers in London.
      </em>
    ),
    author: "- Marcus J.",
  },
];

export default function EmployeeStoriesSection() {
  return (
    <section className="w-full bg-[#FFF8F0] py-[80px] px-4 md:px-10">
      <div className="max-w-[1360px] mx-auto flex flex-col items-center">
        {/* Section Heading */}
        <h2 className="text-center text-[#E31E24] text-3xl font-semibold                               leading-[51.20px] mb-[45px]">
          Employee Stories
        </h2>

        {/* Stories Cards Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 w-full">
          {TESTIMONIALS.map((item) => (
            <div
              key={item.id}
              className="w-full bg-white rounded-xl shadow-[0px_5px_20px_0px_rgba(0,0,0,0.10)] h-[192px] relative p-[30px]"
            >
              {/* Quote Mark Icon */}
              <span className="absolute left-[30px] top-[20px] text-[#FF8C00] text-5xl font-bold                               leading-[48px] select-none">
                &quot;
              </span>

              {/* Thickened Italic Quote Text */}
              <div className="pl-[40px] pt-[12px] text-[#333333] text-base italic font-medium                               leading-6">
                {item.quote}
              </div>

              {/* Author Name */}
              <div className="absolute right-[30px] bottom-[25px] text-[#E31E24] text-base font-semibold                               leading-6">
                {item.author}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}