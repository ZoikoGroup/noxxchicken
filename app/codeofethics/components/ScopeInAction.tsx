import React from 'react';
import Image from 'next/image';

const scopeItems = [
  {
    icon: '/hug.png',
    title: 'Employees',
    description: <>Cannot accept improper gifts; must<br />report conflicts.</>,
  },
  {
    icon: '/24.png',
    title: 'Franchisees',
    description: <>Required to run operations with<br />transparency and food safety<br />compliance.</>,
  },
  {
    icon: '/truck.png',
    title: 'Suppliers',
    description: <>Must commit to labor rights, food<br />safety, and ethical sourcing.</>,
  },
  {
    icon: '/shirt.png',
    title: 'Leaders/Managers',
    description: <>Expected to lead by example<br />and enforce the Code.</>,
  },
];

export default function ScopeInAction() {
  return (
    <section className="w-full bg-white rounded-xl px-4 md:px-10 py-12">
      <div className="max-w-[1360px] mx-auto">
        <h2 className="text-red-600 text-3xl font-semibold                               leading-[51.20px] text-center mb-10">
          Scope in Action
        </h2>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {scopeItems.map((item, index) => (
            <div
              key={index}
              className="bg-[#FFFAE8] rounded-xl pl-7 pr-6 pt-[42px] pb-6 flex flex-col gap-4 w-[317px] h-[256px]"
            >
              <Image
                src={item.icon}
                alt={item.title}
                width={32}
                height={32}
                className="w-8 h-8 object-contain"
              />
              <h3 className="text-red-600 text-2xl font-bold                               leading-9">
                {item.title}
              </h3>
              <p className="text-zinc-800 text-base font-normal                               leading-6">
                {item.description}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
