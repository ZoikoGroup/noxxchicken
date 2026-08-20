import React from "react";

const METRICS = [
  { value: "45%", label: "Diverse hires in 2024" },
  { value: "12", label: "Minority suppliers partnered" },
  { value: "25", label: "Cultural events sponsored" },
];

const COMMITMENTS = [
  {
    year: "2025",
    label: "Publish annual D&I highlights update",
    maxW: "176px",
  },
  {
    year: "2026",
    label: "Structured reporting aligned with Zoiko Group ESG framework",
    maxW: "256px",
  },
  {
    year: "2027",
    label: "Third-party D&I assessment and certification",
    maxW: "208px",
  },
];

export default function MetricsSection() {
  return (
    <section className="w-full bg-[#FFF8F0]">
      <div className="max-w-[1440px] mx-auto px-6 lg:px-10 pt-14 pb-16 flex flex-col items-center">
        <h2 className="text-[32px] font-semibold leading-10 text-[#333333] text-center">
          Accountability &amp; Transparency
        </h2>

        <h3 className="mt-10 text-2xl font-bold leading-8 text-[#E31E24]">
          Current Metrics
        </h3>
        <div className="mt-7 w-full grid grid-cols-1 md:grid-cols-3 gap-8 max-w-[1100px]">
          {METRICS.map((metric) => (
            <div
              key={metric.label}
              className="flex flex-col items-center rounded-xl bg-white px-6 py-7 text-center shadow-[0px_2px_8px_0px_rgba(0,0,0,0.05)]"
            >
              <p className="text-3xl font-bold leading-[51.2px] text-[#E31E24]">
                {metric.value}
              </p>
              <p className="mt-1 text-sm font-semibold leading-6 text-[#666666]">
                {metric.label}
              </p>
            </div>
          ))}
        </div>

        <h3 className="mt-12 text-2xl font-bold leading-8 text-[#E31E24]">
          Future Commitments
        </h3>
        <div className="mt-9 w-full max-w-[1100px] relative">
          <div className="absolute left-[15.7%] right-[15.7%] top-[22px] hidden lg:block border-t-2 border-dashed border-[#808080]" />
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
            {COMMITMENTS.map((commitment) => (
              <div
                key={commitment.year}
                className="flex flex-col items-center text-center"
              >
                <span className="relative z-10 inline-flex h-10 items-center rounded-[20px] bg-[#E31E24] px-4 text-sm font-semibold leading-6 text-white">
                  {commitment.year}
                </span>
                <p
                  className="mt-4 text-sm leading-6 text-[#666666]"
                  style={{ maxWidth: commitment.maxW }}
                >
                  {commitment.label}
                </p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
