// components/ImpactTransparencySection.tsx
import React from "react";

const metrics = [
  { icon: "🍽️", value: "25,000+", label: "Meals donated" },
  { icon: "⏰", value: "1,200+", label: "Hours volunteered" },
  { icon: "💝", value: "$45,000", label: "Funds raised for local causes" },
];

const reportChips = ["Impact metrics", "Success stories", "Future commitments"];

const roadmap = [
  { year: "2025", label: "Enhanced data collection" },
  { year: "2026", label: "Full ESG integration" },
];

export default function ImpactTransparencySection() {
  return (
    <section className="w-full bg-[#FFF8F0]">
      <div className="max-w-[1440px] mx-auto px-6 lg:px-10 pt-10 pb-12">
        <h2 className="text-[32px] font-semibold leading-[41.6px] text-[#333333] text-center">
          Impact &amp; Transparency
        </h2>

        <div className="mt-8 grid grid-cols-1 lg:grid-cols-2 gap-10">
          {/* Left: Metrics */}
          <div>
            <h3 className="text-[23px] font-bold leading-[32.2px] text-[#E31E24]">
              Metrics Tracked from Day One
            </h3>
            <div className="mt-5 flex flex-col gap-5">
              {metrics.map((metric) => (
                <div
                  key={metric.label}
                  className="flex items-center gap-5 rounded-2xl bg-white p-6 shadow-[0_2px_12px_rgba(0,0,0,0.06)]"
                >
                  <span
                    className="text-[32px] leading-[51.2px] shrink-0"
                    aria-hidden="true"
                  >
                    {metric.icon}
                  </span>
                  <div>
                    <p className="text-2xl font-bold leading-[38.4px] text-[#E31E24]">
                      {metric.value}
                    </p>
                    <p className="text-sm font-semibold leading-[22.4px] text-[#666666]">
                      {metric.label}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Right: Annual Reporting */}
          <div>
            <h3 className="text-[23px] font-bold leading-[32.2px] text-[#E31E24]">
              Annual Reporting
            </h3>
            <div className="mt-5 rounded-2xl bg-white p-7 shadow-[0_2px_12px_rgba(0,0,0,0.06)]">
              <div className="flex items-start gap-4">
                <span
                  className="text-[29px] leading-[57.6px] text-[#E31E24] shrink-0"
                  aria-hidden="true"
                >
                  📋
                </span>
                <div>
                  <h4 className="text-lg font-semibold leading-[25.2px] text-[#E31E24]">
                    Community Highlights Report
                  </h4>
                  <p className="mt-1 text-sm leading-[22.4px] text-[#666666]">
                    Concise, visual summary published online annually with full
                    transparency.
                  </p>
                </div>
              </div>
              <div className="mt-5 flex flex-wrap gap-2">
                {reportChips.map((chip) => (
                  <span
                    key={chip}
                    className="inline-flex items-center rounded-xl bg-[#E31E24] px-3.5 py-1.5 text-xs font-semibold leading-[19.2px] text-white"
                  >
                    {chip}
                  </span>
                ))}
              </div>
            </div>

            <h4 className="mt-6 text-lg font-semibold leading-[25.2px] text-[#E31E24]">
              Future Integration
            </h4>
            <p className="mt-1 text-sm leading-[22.4px] text-[#666666]">
              Long-term goal: alignment with Zoiko Group ESG reporting for
              comprehensive impact tracking.
            </p>

            <div className="mt-4 flex flex-col gap-4">
              {roadmap.map((step) => (
                <div key={step.year} className="flex items-center gap-3">
                  <span className="inline-flex h-[31px] min-w-[60px] items-center justify-center rounded-full bg-[#E31E24] px-3 text-xs font-semibold leading-[19.2px] text-white">
                    {step.year}
                  </span>
                  <span className="text-sm leading-[22.4px] text-[#666666]">
                    {step.label}
                  </span>
                </div>
              ))}
            </div>
            <div className="mt-4 h-0.5 w-full bg-[#E31E24]" />
          </div>
        </div>
      </div>
    </section>
  );
}
