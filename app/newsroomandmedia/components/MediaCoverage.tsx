"use client";

import React from "react";

const coverage = [
  {
    outlet: "Forbes",
    quote: (
      <>
        "Noxx Chicken's rapid expansion represents a <br />
        new generation of culturally-inspired fast food <br />
        brands."
      </>
    ),
  },
  {
    outlet: "BBC",
    quote: (
      <>
        "The Caribbean-inspired chain is making waves <br />
        across London's diverse food scene."
      </>
    ),
  },
  {
    outlet: "The Guardian",
    quote: (
      <>
        "Noxx Chicken's commitment to sustainability <br />
        sets them apart in the QSR industry."
      </>
    ),
  },
];

export default function MediaCoverage() {
  return (
    <section className="w-full bg-[#FFF8F0] py-20 px-6">
      <div className="max-w-[1440px] mx-auto">
        {/* Gap reduced from mb-16 to mb-8 */}
        <h2 className="text-center text-[#333333] text-3xl font-semibold leading-10 mb-8">
          Media Coverage Highlights
        </h2>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {coverage.map((item, idx) => (
            <div key={idx} className="bg-white rounded-xl shadow-[0px_4px_12px_0px_rgba(0,0,0,0.05)] p-8 flex flex-col items-center text-center">
              <h3 className="text-[#E31E24] text-2xl font-bold leading-10 h-10">
                {item.outlet}
              </h3>
              
              <p className="text-[#333333] text-base font-normal italic leading-6 flex-grow mt-4 mb-8">
                {item.quote}
              </p>
              
              <div className="flex gap-3 justify-center">
                <button className="px-5 py-3 border-2 border-[#E31E24] rounded-lg text-[#E31E24] text-base font-semibold hover:bg-[#E31E24] hover:text-white transition-colors">
                  Read Full Article
                </button>
                <button className="px-5 py-3 bg-[#F5F5F5] border border-[#DDDDDD] rounded-lg text-[#333333] text-base font-semibold hover:bg-[#e0e0e0] transition-colors">
                  Share
                </button>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}