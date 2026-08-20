import React from "react";

export default function OurFoundation() {
  return (
    <section className="w-full bg-[#FFF8F0]">
      <div className="max-w-[1440px] mx-auto px-6 lg:px-10 pt-16 pb-16 flex flex-col lg:flex-row lg:items-start justify-between gap-12">
        {/* Left: Text Content */}
        <div className="max-w-[660px] flex flex-col">
          <h2 className="text-[#333333] text-3xl font-semibold leading-10">
            Our Foundation
          </h2>
          <p className="mt-[9px] text-[#666666] text-base font-normal leading-6">
            Created as the philanthropic arm of{" "}
            <span className="font-bold">Zoiko Group Inc.</span>, supporting all
            subsidiaries
            <br />
            (Zoiko Foods, ZoikoTech, Zoiko Communications, Zoiko Healthcare,
            etc.).
          </p>
          <h3 className="mt-[62px] text-[#E31E24] text-2xl font-bold leading-8">
            Our Mission
          </h3>
          <p className="mt-[2px] text-[#333333] text-base font-normal leading-6">
            &quot;To uplift communities worldwide by investing in food,
            education, culture, and sustainability.&quot;
          </p>
          <h3 className="mt-[34px] text-[#E31E24] text-2xl font-bold leading-8">
            Global Presence
          </h3>
          <p className="mt-0 text-[#333333] text-base font-normal leading-6 whitespace-nowrap">
            Focus on regions where Zoiko operates:{" "}
            <span className="font-bold">
              USA, UK, Caribbean, Africa, Europe, Asia-Pacific
            </span>
            .
          </p>
        </div>

        {/* Right: Evolution Card */}
        <div className="shrink-0 w-full max-w-[384px] h-[224px] bg-white rounded-2xl shadow-[0px_4px_16px_0px_rgba(0,0,0,0.10)] flex flex-col items-center px-6">
          <h3 className="mt-[34px] text-[#E31E24] text-2xl font-bold leading-8">
            Our Evolution
          </h3>
          <div className="mt-[21px] flex items-start justify-between">
            <div className="flex w-32 flex-col items-center">
              <span className="w-16 h-10 bg-[#E31E24] rounded-[20px] flex items-center justify-center text-white text-base font-semibold leading-6">
                Now
              </span>
              <span className="mt-[17px] w-32 text-center text-[#666666] text-sm font-light leading-6">
                Corporate initiative
                <br />
                under Zoiko Group
              </span>
            </div>
            <span className="mt-[6px] w-6 text-center text-[#E31E24] text-2xl font-bold leading-10">
              →
            </span>
            <div className="flex w-36 flex-col items-center">
              <span className="w-20 h-10 bg-[#E31E24] rounded-[20px] flex items-center justify-center text-white text-base font-semibold leading-6">
                Future
              </span>
              <span className="mt-[28px] w-36 text-center text-[#666666] text-sm font-light leading-6">
                Formal nonprofit entity
              </span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
