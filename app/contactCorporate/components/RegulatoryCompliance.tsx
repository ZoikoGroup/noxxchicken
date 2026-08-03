"use client";

import React from "react";

export default function RegulatoryCompliance() {
  return (
    <section className="w-full bg-gradient-to-r from-[#E31E24] to-[#FF8C00] py-10 px-4 md:px-8                             text-white">
      <div className="max-w-[1218px] mx-auto flex flex-col items-center text-center">
        
        {/* Title */}
        <h2 className="text-2xl font-bold leading-8 mb-4">
          Regulatory &amp; Compliance
        </h2>

        {/* Main Body Description */}
        <p className="text-base font-normal leading-6 max-w-[811px] mb-8">
          Compliance and ethics inquiries are overseen directly by Zoiko Foods Corp. under Zoiko Group Inc. governance.{" "}
          <br className="hidden md:inline" />
          For urgent government or legal matters, please contact{" "}
          <a
            href="mailto:compliance@noxxchicken.com"
            className="font-bold hover:opacity-90 transition-opacity"
          >
            compliance@noxxchicken.com
          </a>
        </p>

        {/* Divider & Disclaimer */}
        <div className="w-full border-t border-white/80 pt-5">
          <p className="text-base leading-6">
            <span className="font-bold">Disclaimer:</span>{" "}
            <span className="font-normal">
              Corporate Contact is for business inquiries only. Guest support requests must go through Contact Us.
            </span>
          </p>
        </div>

      </div>
    </section>
  );
}