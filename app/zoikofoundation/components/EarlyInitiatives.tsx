import React from "react";
import Image from "next/image";

interface InitiativeCard {
  image: string;
  alt: string;
  title: string;
  description: React.ReactNode;
  status: string;
  statusColor: string;
  statusWidth: string;
}

const initiatives: InitiativeCard[] = [
  {
    image: "/$.png",
    alt: "Pilot Scholarship Fund",
    title: "Pilot Scholarship Fund",
    description: (
      <>
        Supporting Caribbean diaspora students
        <br />
        in the USA, UK, and Africa with
        <br />
        educational opportunities.
      </>
    ),
    status: "Active",
    statusColor: "bg-[#28A745]",
    statusWidth: "w-14",
  },
  {
    image: "/foodd.png",
    alt: "Surplus Food Relief",
    title: "Surplus Food Relief",
    description: (
      <>
        Drives led by Noxx Chicken under Zoiko
        <br />
        Foods Corp. to redistribute excess food
        <br />
        to those in need.
      </>
    ),
    status: "Active",
    statusColor: "bg-[#28A745]",
    statusWidth: "w-14",
  },
  {
    image: "/party.png",
    alt: "Cultural Festival Sponsorship",
    title: "Cultural Festival Sponsorship",
    description: (
      <>
        Supporting Afro-Caribbean cultural
        <br />
        festivals in London, Toronto, and
        <br />
        Kingston.
      </>
    ),
    status: "Active",
    statusColor: "bg-[#28A745]",
    statusWidth: "w-14",
  },
  {
    image: "/laptop.png",
    alt: "Digital Inclusion Programs",
    title: "Digital Inclusion Programs",
    description: (
      <>
        Exploring digital literacy and technology
        <br />
        access programs through Zoiko Tech.
      </>
    ),
    status: "In Development",
    statusColor: "bg-[#17A2B8]",
    statusWidth: "w-28",
  },
  {
    image: "/recyclee.png",
    alt: "Sustainability Pilots",
    title: "Sustainability Pilots",
    description: (
      <>
        Early-stage packaging and waste
        <br />
        reduction initiatives across our
        <br />
        restaurant network.
      </>
    ),
    status: "Pilot",
    statusColor: "bg-[#FF8C00]",
    statusWidth: "w-12",
  },
];

function InitiativeCard({ item }: { item: InitiativeCard }) {
  return (
    <div className="w-80 h-64 bg-white rounded-2xl outline outline-1 outline-offset-[-1px] outline-[#EFEFEF] flex flex-col items-center text-center px-6 pt-[33px] pb-[20px]">
      <Image
        src={item.image}
        alt={item.alt}
        width={36}
        height={36}
        className="h-9 w-9 object-contain"
      />
      <h3 className="mt-3 text-[#E31E24] text-lg font-bold leading-6">
        {item.title}
      </h3>
      <p className="mt-3 text-[#666666] text-sm font-normal leading-6">
        {item.description}
      </p>
      <div className="mt-auto">
        <span
          className={`inline-flex h-5 ${item.statusWidth} items-center justify-center rounded-xl ${item.statusColor} text-white text-xs font-semibold leading-4`}
        >
          {item.status}
        </span>
      </div>
    </div>
  );
}

export default function EarlyInitiatives() {
  return (
    <section className="w-full bg-[#FFF8F0]">
      <div className="max-w-[1440px] mx-auto px-6 lg:px-10 pt-16 pb-20">
        <h2 className="text-center text-[#333333] text-3xl font-semibold leading-10">
          Early Initiatives
        </h2>
        <p className="mt-4 text-center text-[#666666] text-base font-normal leading-6">
          Building momentum with realistic, impactful programs that set the
          foundation
          <br />
          for larger-scale change.
        </p>

        <div className="mt-10 flex flex-col gap-[29px]">
          {/* Row 1: 3 cards */}
          <div className="flex flex-wrap justify-center gap-x-[26px]">
            {initiatives.slice(0, 3).map((item) => (
              <InitiativeCard key={item.title} item={item} />
            ))}
          </div>
          {/* Row 2: 2 cards */}
          <div className="flex flex-wrap justify-center gap-x-[26px]">
            {initiatives.slice(3).map((item) => (
              <InitiativeCard key={item.title} item={item} />
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
