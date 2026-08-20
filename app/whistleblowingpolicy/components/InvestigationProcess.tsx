import React from 'react';

export default function InvestigationProcess() {
  const steps = [
    {
      number: 1,
      title: "Acknowledgment",
      description: "Report confirmed within 5 business days.",
    },
    {
      number: 2,
      title: "Assessment",
      description: "Determine scope and seriousness.",
    },
    {
      number: 3,
      title: "Investigation",
      description: "Conducted by Zoiko Foods Compliance Team; external specialists engaged if needed.",
    },
    {
      number: 4,
      title: "Outcome & Action",
      description: "Steps taken communicated where legally appropriate.",
    },
  ]

  return (
    <section className="w-full py-16 flex justify-center                  ">
      <div className="w-[1360px] max-w-full px-4 flex flex-col items-center">
        {/* Section Heading */}
        <h2 className="text-red-600 text-3xl font-semibold leading-[51.20px] mb-12 text-center">
          Investigation Process
        </h2>

        {/* Timeline Container */}
        <div className="w-[800px] max-w-full relative flex flex-col gap-8">
          {steps.map((step, index) => (
            <div key={index} className="relative flex items-center">
              {/* Connecting Line between steps (except last) */}
              {index < steps.length - 1 && (
                <div className="absolute left-6 top-12 w-0.5 h-16 bg-amber-500 z-0" />
              )}

              {/* Number Circle */}
              <div className="w-12 h-12 bg-red-600 rounded-full flex items-center justify-center shrink-0 z-10">
                <span className="text-white text-lg font-bold leading-7">
                  {step.number}
                </span>
              </div>

              {/* Content Card */}
              <div className="ml-6 flex-1 bg-[#F5F5F5] rounded-lg p-6 shadow-sm">
                <h3 className="text-red-600 text-2xl font-bold leading-9 mb-2">
                  {step.title}
                </h3>
                <p className="text-zinc-800 text-base font-normal leading-6">
                  {step.description}
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}