import React from 'react';
import Image from 'next/image';

const items = [
  {
    icon: '/note.png',
    title: 'Supplier Code of Conduct',
    description: "All suppliers must sign and adhere to Zoiko Foods' Code.",
  },
  {
    icon: '/chain.png',
    title: 'Modern Slavery & Labor Laws',
    description: 'Compliance with UK Modern Slavery Act, U.S. labor protections, and regional equivalents.',
  },
  {
    icon: '/$.png',
    title: 'Fair Pay & Safe Work',
    description: 'Commitment to fair labor across employees, franchisees, and supplier networks.',
  },
];

export default function LaborEthicalStandards() {
  return (
    <section className="w-full bg-white py-14">
      <div className="max-w-[1360px] mx-auto px-10">
        <h2 className="text-[#E31E24] text-3xl font-semibold font-['Inter'] leading-[51.20px] text-center mb-10">
          Labor &amp; Ethical Standards
        </h2>

        <div className="flex flex-col gap-6 max-w-[981px] mx-auto">
          {items.map((item, i) => (
            <div
              key={i}
              className="bg-[#EEEDED] rounded-lg border-l-4 border-[#FCAF17] px-5 flex items-center gap-5 w-[981px] h-[106px]"
            >
              <Image src={item.icon} alt={item.title} width={32} height={32} className="w-8 h-8 object-contain shrink-0" />
              <div>
                <h3 className="text-[#E31E24] text-2xl font-bold font-['Inter'] leading-9">
                  {item.title}
                </h3>
                <p className="text-[#333333] text-base font-normal font-['Inter'] leading-6 mt-1">
                  {item.description}
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
