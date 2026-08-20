import React from "react";

const INITIATIVES = [
  {
    title: (
      <>
        Diverse Hiring
        <br />
        Pipelines
      </>
    ),
    description: (
      <>
        Built in pilot markets (USA, UK,
        <br />
        Caribbean) with partnerships with
        <br />
        diverse recruiting organizations and
        <br />
        community groups.
      </>
    ),
    stat: "45%",
    statLabel: "Diverse hires in 2024",
    badge: "Active",
    badgeClass: "bg-[#28A745]",
  },
  {
    title: (
      <>
        Supplier Diversity
        <br />
        Program
      </>
    ),
    description: (
      <>
        Working with minority-owned farms and
        <br />
        packaging providers to build a more
        <br />
        inclusive supply chain.
      </>
    ),
    stat: "12",
    statLabel: "Diverse suppliers onboarded",
    badge: "Pilot",
    badgeClass: "bg-[#FF8C00]",
  },
  {
    title: <>D&amp;I Training Program</>,
    description: (
      <>
        Embedded in franchisee onboarding and
        <br />
        ongoing staff development across all
        <br />
        locations.
      </>
    ),
    stat: "100%",
    statLabel: "Franchisees trained",
    badge: "Active",
    badgeClass: "bg-[#28A745]",
  },
  {
    title: (
      <>
        Community
        <br />
        Partnerships
      </>
    ),
    description: (
      <>
        Exploring partnerships with community
        <br />
        organizations to scale initiatives globally
        <br />
        and support local diversity efforts.
      </>
    ),
    stat: "8",
    statLabel: "Partnerships being explored",
    badge: "In Development",
    badgeClass: "bg-[#17A2B8]",
  },
];

export default function ActionsInMotionSection() {
  return (
    <section className="w-full bg-[#FFF8F0]">
      <div className="max-w-[1440px] mx-auto px-6 lg:px-10 pt-14 pb-16">
        <h2 className="text-[32px] font-semibold leading-10 text-[#333333] text-center">
          Actions in Motion
        </h2>
        <p className="mt-3 text-center text-base leading-6 text-[#666666]">
          Real initiatives driving change across our pilot markets and beyond.
        </p>
        <div className="mt-10 grid grid-cols-1 md:grid-cols-2 xl:grid-cols-4 gap-8 items-stretch">
          {INITIATIVES.map((initiative) => (
            <div
              key={initiative.stat}
              className="flex flex-col rounded-2xl border border-[#F0F0F0] bg-white p-6"
            >
              <div className="flex items-start justify-between gap-2">
                <h3 className="text-lg font-bold leading-6 text-[#E31E24]">
                  {initiative.title}
                </h3>
                <span
                  className={`inline-flex h-5 shrink-0 items-center rounded-xl px-3 text-xs font-semibold leading-4 text-white ${initiative.badgeClass}`}
                >
                  {initiative.badge}
                </span>
              </div>
              <p className="mt-3 text-sm font-extralight leading-6 text-[#666666]">
                {initiative.description}
              </p>
              <div className="mt-6 pt-6 border-t border-[#FFF8F0] text-center">
                <p className="text-2xl font-bold leading-10 text-[#E31E24]">
                  {initiative.stat}
                </p>
                <p className="mt-1 text-xs font-semibold leading-5 text-[#666666]">
                  {initiative.statLabel}
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
