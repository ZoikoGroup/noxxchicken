"use client";

import React from "react";
import Image from "next/image";
import Link from "next/link";

export default function CorporateHero() {
  return (
    <section className="w-full bg-gradient-to-r from-[#E31E24] to-[#FF8C00] py-8 md:py-[46px] overflow-hidden                                    ">
      <div className="max-w-[1360px] mx-auto px-6 md:px-20 flex flex-col lg:flex-row items-center lg:items-end justify-between gap-10 pb-4">
        
        {/* Left Column Content */}
        <div className="flex flex-col gap-8 max-w-[570px] w-full shrink-0">
          
          {/* Main Title */}
          <h1 className="text-white text-4xl md:text-5xl font-bold leading-tight md:leading-[57.60px]">
            Connecting with <br className="hidden md:inline" />
            Noxx Chicken
          </h1>

          {/* Subtitle */}
          <p className="text-white/90 text-lg font-normal leading-8">
            For investors, partners, media, and regulators — this is your official<br className="hidden md:inline" />
            gateway to our corporate team.
          </p>

          {/* Alert Notice Banner - Text tuned to soft lighter white */}
          <div className="w-full bg-[#FF8C00]/70 rounded-lg border-l-4 border-[#FF8C00] backdrop-blur-[5px] px-6 py-4 flex flex-wrap items-center gap-1 text-white/90 text-base leading-6">
            <span className="font-bold text-white">Important:</span>
            <span className="font-normal text-white/80">For customer service inquiries, please visit</span>
            <Link 
              href="/contact-us" 
              className="font-bold text-white underline hover:opacity-80 transition-opacity"
            >
              Contact Us
            </Link>
            <span className="text-white/80">.</span>
          </div>

        </div>

        {/* Right Column Image Container */}
        <div className="w-full lg:w-[563px] h-auto rounded-lg overflow-hidden shadow-lg shrink-0">
          <Image
            src="/fam.png"
            alt="Noxx Chicken Corporate Team"
            width={563}
            height={394}
            className="w-full h-auto object-cover rounded-lg"
            priority
          />
        </div>

      </div>
    </section>
  );
}