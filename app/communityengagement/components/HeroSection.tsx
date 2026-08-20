// components/HeroSection.tsx
import React from "react";

export default function HeroSection() {
  return (
    <section className="w-full bg-gradient-to-r from-[#E31E24] to-[#FF8C00] overflow-hidden">
      <div className="max-w-[1440px] mx-auto px-6 lg:px-10 pt-20 pb-24 flex flex-col items-center text-center">
        <h1 className="max-w-[1180px] text-white text-4xl md:text-5xl font-bold leading-[57.6px]">
          Rooted in Culture.
          <br />
          Growing with Our
          <br />
          Communities.
        </h1>
        <p className="mt-5 max-w-[831px] text-white text-lg md:text-xl font-normal leading-[26px]">
          Inspired by Caribbean and Afro-diaspora heritage, Noxx Chicken
          invests in food access, youth, and culture — wherever we operate.
        </p>
        <a
          href="#"
          className="mt-10 inline-flex h-[43px] px-6 items-center justify-center bg-white rounded-lg text-[15px] font-semibold leading-[18px] text-[#E73939] hover:bg-zinc-50 transition-colors"
        >
          Submit a Project Idea
        </a>
      </div>
    </section>
  );
}
