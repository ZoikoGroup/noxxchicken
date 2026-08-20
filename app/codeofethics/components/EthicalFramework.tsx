import React from 'react';

const appliesTo = [
  <>Employees at all<br />levels</>,
  <>Franchisees &<br />master franchise<br />partners</>,
  <>Suppliers &<br />contractors</>,
  <>Advisors, agents,<br />and intermediaries</>,
];

const values = [
  'Integrity',
  'Respect',
  'Accountability',
  'Responsibility',
  'Fairness',
  'Guest Trust',
];

export default function EthicalFramework() {
  return (
    <section className="w-full px-4 md:px-10 py-12">
      <div className="max-w-[1360px] mx-auto bg-[#FFFAE8] rounded-xl shadow-[0px_4px_12px_0px_rgba(255,140,0,0.08)] p-6 md:p-10 flex flex-col items-center">
        {/* Section Title */}
        <h2 className="text-red-600 text-3xl font-semibold                      leading-[51.20px] text-center mb-2">
          Our Ethical Framework
        </h2>

        {/* Rooted In */}
        <p className="text-zinc-800 text-base font-normal                      leading-6 text-center mb-4">
          Rooted in{' '}
          <span className="text-red-600 text-base font-semibold">
            Zoiko Group&apos;s Code of Governance &amp; Ethics
          </span>
          .
        </p>

        {/* Applies To */}
        <p className="text-red-600 text-xl font-bold                      leading-8 text-center mb-6">
          Applies to:
        </p>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 w-full mb-8">
          {appliesTo.map((item, index) => (
            <div
              key={index}
              className="bg-white rounded-lg border-l-4 border-amber-500 pl-[32px] pr-6 py-8 flex items-start justify-start shadow-sm min-h-[128px]"
            >
              <span className="text-zinc-800 text-lg font-semibold                      leading-6 text-left ">
                {item}
              </span>
            </div>
          ))}
        </div>

        {/* Built on values banner */}
        <div className="w-full bg-red-600 rounded-lg p-6 flex flex-col items-center">
          <h3 className="text-white text-2xl font-bold                      leading-9 mb-4">
            Built on values:
          </h3>
          <div className="flex flex-wrap justify-center gap-3">
            {values.map((value, index) => (
              <span
                key={index}
                className="bg-white text-red-600 text-sm font-semibold                      leading-6 px-5 py-2 rounded-[20px]"
              >
                {value}
              </span>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
