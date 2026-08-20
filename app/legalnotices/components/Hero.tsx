// components/Hero.tsx
import React from 'react';

export default function Hero() {
  return (
    <section className="w-full h-60 bg-gradient-to-r from-[#E31E24] to-[#FF8C00] flex flex-col items-center justify-center text-center px-4">
      <div className="max-w-[1440px] mx-auto space-y-2">
        {/* Main Heading */}
        <h1 className="text-white text-3xl sm:text-4xl md:text-5xl font-bold font-sans leading-tight md:leading-[76.80px]">
          Our Legal Position
        </h1>

        {/* Subheading */}
        <p className="text-white text-lg font-light                                leading-7 whitespace-nowrap">
          These notices explain the legal framework for using Noxx Chicken&apos;s website, app, and services.
        </p>
      </div>
    </section>
  );
}