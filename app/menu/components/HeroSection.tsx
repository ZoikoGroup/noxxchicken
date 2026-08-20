import React from "react";
import Image from "next/image";

export default function HeroSection() {
  return (
    <section className="w-full bg-gradient-to-r from-[#E31E24] to-[#FF8C00] overflow-hidden">
      <div className="max-w-[1440px] mx-auto px-6 lg:px-10 py-16 lg:py-24 flex flex-col lg:flex-row lg:items-center gap-10 lg:gap-[60px]">
        {/* Left: Copy */}
        <div className="text-center lg:text-left lg:max-w-[580px] lg:shrink-0">
          <h1 className="text-white text-4xl md:text-5xl font-bold leading-[1.2]">
            Flavors That Tell Your
            <br />
            Story
          </h1>
          <p className="mt-8 text-white text-lg font-light leading-8 opacity-90">
            Discover our AI-curated menu that adapts to your taste, time of
            day,
            <br />
            and local favorites. Every dish is crafted with our signature
            ginger
            <br />
            fusion that celebrates bold, innovative flavors.
          </p>
          <div className="mt-12 flex flex-col sm:flex-row items-center lg:items-start gap-4">
            <button
              type="button"
              className="inline-flex h-11 px-7 items-center justify-center bg-white rounded-md text-base font-semibold text-[#E31E24] hover:bg-zinc-50 transition-colors cursor-pointer"
            >
              Reorder Your Favorites
            </button>
            <button
              type="button"
              className="inline-flex h-11 px-7 items-center justify-center bg-amber-500 rounded-md text-base font-semibold text-white outline outline-1 outline-offset-[-1px] outline-white hover:bg-amber-600 transition-colors cursor-pointer"
            >
              Try AR Menu Preview
            </button>
          </div>
        </div>

        {/* Right: Hero image in white frame */}
        <div className="relative w-full max-w-[637px] mx-auto lg:mx-0 lg:shrink-0 aspect-[892/593] bg-white rounded-2xl overflow-hidden shadow-[0px_8px_30px_0px_rgba(0,0,0,0.15)]">
          <Image
            src="/barbecue-chicken-with-vegetables-on-wooden-table-2024-10-23-07-51-19-utc 1.png"
            alt="Noxx Chicken dish"
            fill
            priority
            className="object-cover"
            sizes="(max-width: 1024px) 100vw, 637px"
          />
        </div>
      </div>
    </section>
  );
}
