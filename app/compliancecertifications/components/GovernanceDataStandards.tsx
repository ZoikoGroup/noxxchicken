import React from 'react';

const items = [
  {
    icon: '🏛️',
    title: 'Zoiko Group Governance Framework',
    description: 'Oversight across ethics, anti-bribery, and risk management.',
  },
  {
    icon: '🔒',
    title: 'GDPR (EU/UK) & CCPA (California)',
    description: 'Compliance with global privacy regulations.',
  },
  {
    icon: '💳',
    title: 'PCI DSS',
    boldText: 'Payment Security: ',
    normalText: 'Digital orders processed securely to protect customer data.',
  },
];

export default function GovernanceDataStandards() {
  return (
    <section className="w-full bg-white py-14">
      <div className="max-w-[1360px] mx-auto px-10">
        <h2 className="text-[#E31E24] text-3xl font-semibold font-['Inter'] leading-[51.20px] text-center mb-10">
          Governance &amp; Data Standards
        </h2>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {items.map((item, i) => (
            <div
              key={i}
              className="bg-[#EEEDED] rounded-xl border-l-4 border-[#FCAF17] p-8 flex flex-col gap-4"
            >
              <h3 className="text-[#E31E24] text-2xl font-bold font-['Inter'] leading-9">
                {item.title}
              </h3>
              <p className="text-[#333333] text-base font-['Inter'] leading-6">
                {item.boldText && (
                  <span className="font-bold">{item.boldText}</span>
                )}
                {item.normalText || item.description}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
