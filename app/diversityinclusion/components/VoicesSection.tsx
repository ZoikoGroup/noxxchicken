import React from "react";

const TEAM_MEMBERS = [
  {
    name: "Maria Rodriguez",
    role: "Regional Manager, USA",
    quote: (
      <>
        At Noxx, my heritage isn&apos;t just accepted—it&apos;s
        <br />
        celebrated. I bring my whole self to work every day.
      </>
    ),
    badge: "Latina Leadership",
  },
  {
    name: "Kwame Asante",
    role: "Franchise Owner, London",
    quote: (
      <>
        Starting my own Noxx location was supported every
        <br />
        step of the way. The diverse supplier program helped
        <br />
        me connect with my community.
      </>
    ),
    badge: "Black Business Owner",
  },
  {
    name: "Priya Sharma",
    role: "Head of Supply Chain",
    quote: (
      <>
        Leading supplier diversity initiatives allows me to
        <br />
        create real change while advancing in my career.
        <br />
        Impact and growth go hand in hand here.
      </>
    ),
    badge: "South Asian Excellence",
  },
];

export default function VoicesSection() {
  return (
    <section className="w-full bg-white">
      <div className="max-w-[1440px] mx-auto px-6 lg:px-10 pt-14 pb-16">
        <h2 className="text-[32px] font-semibold leading-10 text-[#333333] text-center">
          Voices from Our Team
        </h2>
        <div className="mt-10 grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-8 items-stretch">
          {TEAM_MEMBERS.map((member) => (
            <div
              key={member.name}
              className="flex flex-col overflow-hidden rounded-2xl border border-[#F0F0F0] bg-[#F5F5F5]"
            >
              {/* Photo placeholder — matches the Figma design; drop in team headshots later if needed */}
              <div className="h-48 w-full bg-black/50" />
              <div className="flex flex-col px-6 pt-12 pb-6">
                <h3 className="text-2xl font-bold leading-8 text-[#E31E24]">
                  {member.name}
                </h3>
                <p className="mt-2 text-sm font-light leading-6 text-[#A9A9A9]">
                  {member.role}
                </p>
                <p className="mt-3.5 -ml-[13px] -mr-[12px] text-base font-normal italic leading-6 text-[#666666]">
                  &ldquo;{member.quote}&rdquo;
                </p>
                <span className="mt-3.5 inline-flex h-7 w-fit items-center rounded-2xl bg-[#28A745] px-4 text-xs font-semibold leading-5 text-white">
                  {member.badge}
                </span>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
