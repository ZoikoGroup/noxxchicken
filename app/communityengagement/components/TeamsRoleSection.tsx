// components/TeamsRoleSection.tsx
import React from "react";

const employees = [
  { icon: "📅", text: "Volunteer leave days in select markets" },
  { icon: "🤝", text: "Team building through community service" },
  { icon: "🏆", text: "Recognition for community leadership" },
];

const franchisees = [
  "Annual Commitment: One community initiative minimum",
  "Brand Standards: Community engagement embedded in franchise agreement",
  "Local Focus: Choose initiatives that serve your local community",
];

export default function TeamsRoleSection() {
  return (
    <section className="w-full bg-[#FFF8F0]">
      <div className="max-w-[1440px] mx-auto px-6 lg:px-10 pt-12 pb-16">
        <h2 className="text-[32px] font-semibold leading-[41.6px] text-[#333333] text-center">
          Our Team&apos;s Role
        </h2>
        <div className="mt-8 grid grid-cols-1 lg:grid-cols-2 gap-8">
          {/* Employees */}
          <div className="flex flex-col rounded-2xl border border-[#F0F0F0] bg-white p-7">
            <span className="text-5xl leading-[76.8px]" aria-hidden="true">
              👥
            </span>
            <h3 className="text-[23px] font-bold leading-[32.2px] text-[#E31E24]">
              Employees
            </h3>
            <p className="mt-2 text-[15px] leading-6 text-[#666666]">
              Encouraged to volunteer locally with support from Noxx Chicken.
            </p>
            <div className="mt-6 flex flex-col gap-3">
              {employees.map((item) => (
                <div
                  key={item.text}
                  className="flex items-center gap-3 rounded-xl bg-[#E31E24] px-4 py-2.5"
                >
                  <span
                    className="text-xl leading-[32px] shrink-0"
                    aria-hidden="true"
                  >
                    {item.icon}
                  </span>
                  <p className="text-sm font-semibold leading-[22.4px] text-white">
                    {item.text}
                  </p>
                </div>
              ))}
            </div>
            <a
              href="#"
              className="mt-7 inline-flex h-[47px] self-start items-center justify-center rounded-lg border-2 border-[#E31E24] px-6 text-[15px] font-semibold leading-[18px] text-[#E31E24] hover:bg-[#E31E24] hover:text-white transition-colors"
            >
              Employee Volunteer Program
            </a>
          </div>

          {/* Franchisees */}
          <div className="flex flex-col rounded-2xl border border-[#F0F0F0] bg-white p-7">
            <span className="text-5xl leading-[76.8px]" aria-hidden="true">
              🏪
            </span>
            <h3 className="text-[23px] font-bold leading-[32.2px] text-[#E31E24]">
              Franchisees
            </h3>
            <p className="mt-2 text-[15px] leading-6 text-[#666666]">
              Required to participate in at least one approved community
              initiative per year — embedded in franchise standards.
            </p>
            <ul className="mt-6 flex flex-col gap-3">
              {franchisees.map((item) => (
                <li
                  key={item}
                  className="text-sm font-bold leading-[22.4px] text-[#E31E24]"
                >
                  {item}
                </li>
              ))}
            </ul>
            <a
              href="#"
              className="mt-7 inline-flex h-[47px] self-start items-center justify-center rounded-lg border-2 border-[#E31E24] px-6 text-[15px] font-semibold leading-[18px] text-[#E31E24] hover:bg-[#E31E24] hover:text-white transition-colors"
            >
              Franchisee Guidelines
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
