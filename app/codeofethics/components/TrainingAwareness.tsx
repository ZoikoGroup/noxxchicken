import React from 'react';
import Image from 'next/image';

const trainingItems = [
  {
    icon: '/00.png',
    title: 'Employee & Franchisee Onboarding',
    description: 'Introduced during onboarding process',
  },
  {
    icon: '/note.png',
    title: 'Supplier Onboarding',
    description: 'Includes acknowledgment of ethical standards',
  },
  {
    icon: '/blue.png',
    title: 'Refresher Sessions',
    description: 'Phased in as global operations expand',
  },
];

export default function TrainingAwareness() {
  return (
    <section className="w-full px-4 md:px-10 py-12">
      <div className="max-w-[1360px] mx-auto">
        <h2 className="text-red-600 text-3xl font-semibold                                     leading-[51.20px] text-center mb-10">
          Training &amp; Awareness
        </h2>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {trainingItems.map((item, index) => (
            <div
              key={index}
              className="bg-yellow-50 rounded-xl pt-[37px] pr-8 pb-8 pl-8 flex flex-col items-center text-center w-[433px] h-[243px]"
            >
              <Image
                src={item.icon}
                alt={item.title}
                width={32}
                height={32}
                className="w-8 h-8 object-contain mb-[22px]"
              />
              <h3 className="text-zinc-800 text-2xl font-bold                                     leading-9 mb-4">
                {item.title}
              </h3>
              <p className="text-zinc-800 text-base font-normal                                     leading-6">
                {item.description}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
