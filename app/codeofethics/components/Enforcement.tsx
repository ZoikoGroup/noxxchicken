import React from 'react';

const enforcementItems = [
  'Termination of employment',
  'Revocation of franchise agreements',
  'Supplier contract termination',
  'Referral to law enforcement if required',
];

export default function Enforcement() {
  return (
    <section className="max-w-[1360px] mx-auto bg-[#FFFAE8] rounded-xl px-4 md:px-10 py-12 mb-8">
      <div>
        <h2 className="text-red-600 text-3xl font-semibold      leading-[51.20px] text-center mb-10">
          Enforcement
        </h2>

        <div className="flex flex-col gap-4 max-w-[1280px] mx-auto">
          {enforcementItems.map((item, index) => (
            <div
              key={index}
              className="bg-white rounded-lg border-l-4 border-red-600 px-8 py-6 shadow-sm"
            >
              <span className="text-zinc-800 text-base font-[550]      leading-6">
                {item}
              </span>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
