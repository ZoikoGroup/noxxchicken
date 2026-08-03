"use client";

import React from "react";

export default function ChildrensPrivacy() {
  return (
    <div className="w-full max-w-[1360px] bg-white rounded-lg border-2 border-[#E0E0E0] overflow-hidden shadow-sm">
      
      {/* Title Header Banner */}
      <div className="w-full bg-[#FFFAE8] border-b border-[#E0E0E0] py-[22px] px-7">
        <h3 className="text-[#333333] text-2xl font-bold                                      leading-8">
          Children&apos;s Privacy
        </h3>
      </div>

      {/* Main Content Layout Body */}
      <div className="w-full bg-white border-t border-[#EFEFEF] p-7">
        <p className="text-[#333333] text-base font-normal                                      leading-6">
          We don&apos;t knowingly collect personal data from children under 13. Parents may contact us to request deletion of any such data.
        </p>
      </div>

    </div>
  );
}