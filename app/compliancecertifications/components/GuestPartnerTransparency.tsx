import React from 'react';

export default function GuestPartnerTransparency() {
  return (
    <section className="w-full bg-white py-14">
      <div className="max-w-[1360px] mx-auto px-10">
        <h2 className="text-[#E31E24] text-3xl font-semibold font-['Inter'] leading-[51.20px] text-center mb-10">
          Guest &amp; Partner Transparency
        </h2>

        <div className="max-w-[880px] mx-auto flex flex-col items-center">
          <div className="w-full bg-[#FFF5F5] rounded-xl border-l-[6px] border-[#E31E24] px-8 py-6 mb-8">
            <p className="text-[#E31E24] text-2xl font-normal font-['Inter'] leading-10 text-center">
              &quot;Every meal is backed by rigorous safety and ethical standards.&quot;
            </p>
          </div>

          <div className="flex items-center gap-1">
            <span className="text-[#333333] text-base font-bold font-['Inter'] leading-6">Contact:</span>
            <a
              href="mailto:compliance@zoikofoods.com"
              className="text-[#E31E24] text-base font-semibold font-['Inter'] leading-6 hover:underline"
            >
              compliance@zoikofoods.com
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
