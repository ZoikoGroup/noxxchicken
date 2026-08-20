import React from 'react';

const principles = [
  {
    title: 'Integrity in Business',
    description: <>No bribery, fraud, and conflicts of<br />interest.</>,
  },
  {
    title: 'Respect for People',
    description: <>Treat colleagues, partners, and<br />guests with dignity.</>,
  },
  {
    title: 'Compliance & Fair Dealing',
    description: <>Follow laws, contracts, and internal<br />policies consistently.</>,
  },
  {
    title: 'Responsibility & Stewardship',
    description: <>Protect brand reputation,<br />community relationships, and<br />company assets.</>,
  },
  {
    title: 'Guest Trust & Food Safety',
    description: <>Never compromise on safety,<br />honesty in marketing, or guest<br />wellbeing.</>,
  },
];

export default function CorePrinciples() {
  return (
    <section className="w-full px-4 md:px-10 py-12">
      <div className="max-w-[1360px] mx-auto">
        <h2 className="text-red-600 text-3xl font-semibold             leading-[51.20px] text-center mb-10">
          Core Principles
        </h2>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-[30px] w-fit mx-auto">
          {principles.slice(0, 3).map((principle, index) => (
            <div
              key={index}
              className="bg-orange-50 rounded-xl outline outline-[2px] outline-offset-[-1px] outline-yellow-600 p-8 flex flex-col items-center text-center w-[317px] h-[280px] justify-center"
            >
              <h3 className="text-zinc-800 text-2xl font-bold             leading-9 mb-4">
                {principle.title}
              </h3>
              <p className="text-zinc-800 text-base font-normal             leading-6">
                {principle.description}
              </p>
            </div>
          ))}
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-[30px] mt-6 w-fit mx-auto">
          {principles.slice(3).map((principle, index) => (
            <div
              key={index}
              className="bg-orange-50 rounded-xl outline outline-[2px] outline-offset-[-1px] outline-yellow-600 p-8 flex flex-col items-center text-center w-[317px] h-[280px] justify-center"
            >
              <h3 className="text-zinc-800 text-2xl font-bold             leading-9 mb-4">
                {principle.title}
              </h3>
              <p className="text-zinc-800 text-base font-normal             leading-6">
                {principle.description}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
