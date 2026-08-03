"use client";

import React from "react";

export default function ReportingBarriers() {
  return (
    <section className="w-full bg-[#FFFBF7] py-12 px-6 md:px-12 flex justify-center">
      <div className="w-full max-w-[1360px] min-h-[591px] bg-gradient-to-br from-[#FFF8F5] to-[#FFF5F0] rounded-xl shadow-[0px_4px_12px_0px_rgba(255,140,0,0.08)] border-l-[6px] border-[#FF8C00] py-16 px-6 md:px-12 flex flex-col items-center justify-between gap-8">
        
        {/* Header Stack */}
        <div className="text-center flex flex-col gap-3">
          <h2 className="text-[#E31E24] text-3xl font-semibold        leading-10">
            Reporting Barriers
          </h2>
          <p className="text-[#333333] text-base font-normal        leading-6">
            If you encounter any accessibility barriers, we want to hear from you:
          </p>
        </div>

        {/* Info Contact Card (Yellow-toned with Left Amber Border) */}
        <div className="w-full max-w-[1274px] bg-[#FFFAE8] rounded-xl shadow-[0px_2px_8px_0px_rgba(0,0,0,0.05)] border-l-[6px] border-[#FF8C00] py-8 px-6 flex flex-col items-center justify-center gap-4 text-center">
          
          {/* Email Info */}
          <div className="text-base        leading-6">
            <span className="text-[#E31E24] font-bold">Email: </span>
            <a 
              href="mailto:accessibility@noxxchicken.com" 
              className="text-[#E31E24] font-semibold hover:underline"
            >
              accessibility@noxxchicken.com
            </a>
          </div>

          {/* Toll-Free Info */}
          <div className="text-base        leading-6">
            <span className="text-[#E31E24] font-bold">Toll-free line: </span>
            <span className="text-[#333333] font-medium">800-484-5574</span>
          </div>

          {/* Region Sub-info */}
          <p className="text-[#333333] text-base font-medium        leading-6">
            Regional contacts available for UK/EU &amp; Caribbean markets
          </p>
        </div>

        {/* SLA Notice Box (Gradient with Left Amber Border) */}
        <div className="w-full max-w-[1274px] bg-gradient-to-r from-[#FFF9E6] to-[#FFFBF0] rounded-lg shadow-[0px_2px_6px_0px_rgba(255,140,0,0.10)] border-l-[6px] border-[#FF8C00] py-4 px-6 flex items-center justify-center text-center">
          <p className="text-[#333333] text-base font-medium        leading-6">
            We acknowledge all accessibility concerns within 5 business days and work toward resolution where possible.
          </p>
        </div>

        {/* Interactive Action Button */}
        <button 
          onClick={() => window.location.href = 'mailto:accessibility@noxxchicken.com?subject=Reporting Accessibility Issue'}
          className="w-full max-w-[288px] h-14 bg-[#E31E24] hover:bg-[#c1151a] text-white text-base font-semibold        leading-6 rounded-lg shadow-[0px_2px_4px_0px_rgba(227,30,36,0.20)] transition-colors duration-200 flex items-center justify-center"
        >
          Report an Accessibility Issue
        </button>

      </div>
    </section>
  );
}