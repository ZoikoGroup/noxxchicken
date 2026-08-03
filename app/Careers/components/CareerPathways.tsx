// components/CareerPathways.tsx
import React from "react";

const STARTUP_ROLES = [
  {
    title: (
      <>
        Franchise Development
        <br />
        Managers
      </>
    ),
    description: (
      <>
        Scale our franchise network
        <br />
        globally.
      </>
    ),
  },
  {
    title: (
      <>
        Business Development
        <br />
        Executives
      </>
    ),
    description: (
      <>
        Partnerships, supplier deals,
        <br />
        catering sales.
      </>
    ),
  },
  {
    title: "Account Managers",
    description: (
      <>
        Support franchisees, corporate
        <br />
        clients, delivery partners.
      </>
    ),
  },
  {
    title: (
      <>
        Restaurant Crew &amp;
        <br />
        Shift Leaders
      </>
    ),
    description: "Frontline heroes.",
  },
];

export default function CareerPathways() {
  return (
    <section className="w-full bg-white pt-6 pb-12 px-4 md:px-8">
      <div className="max-w-[1280px] mx-auto">
        {/* Section Heading */}
        <h2 className="text-center text-[#E31E24] text-3xl font-semibold                                       leading-[51.20px] mb-8">
          Startup Growth Roles
        </h2>

        {/* Roles Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 justify-items-center">
          {STARTUP_ROLES.map((role, index) => (
            <div
              key={index}
              className="w-full max-w-[260px] bg-white rounded-xl shadow-[0px_5px_20px_0px_rgba(0,0,0,0.08)] pt-8 pb-7 px-5 flex flex-col justify-between items-center text-center transition-transform hover:-translate-y-1"
            >
              {/* Content Area */}
              <div className="flex flex-col items-center w-full min-h-[124px] justify-start">
                {/* Title */}
                <h3 className="text-zinc-800 text-lg font-semibold                                       leading-6 min-h-[48px] flex items-center justify-center">
                  {role.title}
                </h3>
                
                {/* Description (Increased top gap by 1px to mt-[13px]) */}
                <p className="mt-[13px] text-zinc-600 text-sm font-normal                                       leading-5">
                  {role.description}
                </p>
              </div>

              {/* Apply Button */}
              <button
                type="button"
                className="mt-6 w-28 h-10 bg-[#E31E24] rounded text-white text-xs font-semibold                                       flex items-center justify-center hover:bg-red-700 transition-colors shrink-0"
              >
                Apply Now
              </button>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}