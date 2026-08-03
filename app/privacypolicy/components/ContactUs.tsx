"use client";

import React from "react";

export default function ContactUs() {
  return (
    <div className="w-full max-w-[1360px] bg-white rounded-lg border-2 border-[#E0E0E0] overflow-hidden shadow-sm">
      
      {/* Title Header Banner */}
      <div className="w-full bg-[#FFFAE8] border-b border-[#E0E0E0] py-[22px] px-7">
        <h3 className="text-[#333333] text-2xl font-bold                                       leading-8">
          Contact Us
        </h3>
      </div>

      {/* Main Content Layout Body */}
      <div className="w-full bg-white border-t border-[#EFEFEF] p-7 flex flex-col gap-4">
        
        {/* Email Row */}
        <div className="text-base                                       leading-6">
          <span className="text-[#E31E24] font-bold">Email: </span>
          <a 
            href="mailto:privacy@zoikofoods.com" 
            className="text-[#E31E24] font-semibold hover:underline"
          >
            privacy@zoikofoods.com
          </a>
        </div>

        {/* Info Text Row */}
        <p className="text-[#333333] text-base font-normal                                       leading-6">
          Regional leads available for USA, UK/EU, Caribbean, and Asia markets.
        </p>

      </div>

    </div>
  );
}