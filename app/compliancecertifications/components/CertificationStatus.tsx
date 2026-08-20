import React from 'react';

const achievedItems = [
  'HACCP compliance',
  'FDA/USDA approvals (USA)',
  'GDPR/CCPA',
  'PCI DSS for payments',
];

const inProgressItems = [
  'BRCGS certification',
  'ISO 14001',
  'Extended sustainability certifications',
];

export default function CertificationStatus() {
  return (
    <section className="w-full bg-[#FFFAE8] py-14">
      <div className="max-w-[1360px] mx-auto px-10">
        <h2 className="text-[#E31E24] text-3xl font-semibold font-['Inter'] leading-[51.20px] text-center mb-10">
          Certification Status
        </h2>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {/* Achieved */}
          <div className="bg-[#E8F5E8] rounded-xl outline outline-2 outline-offset-[-2px] outline-[#28A745] p-8 flex flex-col items-center text-center">
            <span className="text-[#28A745] text-5xl font-normal font-['Inter'] leading-[76.80px] mb-2">
              ✅
            </span>
            <h3 className="text-[#28A745] text-2xl font-bold font-['Inter'] leading-9 mb-4">
              Achieved
            </h3>
            <div className="w-full flex flex-col gap-2 text-left">
              {achievedItems.map((item, i) => (
                <div key={i} className="flex items-center gap-2">
                  <span className="text-[#28A745] text-base font-bold font-['Inter'] leading-6">•</span>
                  <span className="text-[#333333] text-base font-normal font-['Inter'] leading-6">{item}</span>
                </div>
              ))}
            </div>
          </div>

          {/* In Progress */}
          <div className="bg-[#FFF8F0] rounded-xl outline outline-2 outline-offset-[-2px] outline-[#FCAF17] p-8 flex flex-col items-center text-center">
            <span className="text-[#FCAF17] text-5xl font-normal font-['Inter'] leading-[76.80px] mb-2">
              🔄
            </span>
            <h3 className="text-[#FCAF17] text-2xl font-bold font-['Inter'] leading-9 mb-4">
              In Progress
            </h3>
            <div className="w-full flex flex-col gap-2 text-left">
              {inProgressItems.map((item, i) => (
                <div key={i} className="flex items-center gap-2">
                  <span className="text-[#FCAF17] text-base font-bold font-['Inter'] leading-6">•</span>
                  <span className="text-[#333333] text-base font-normal font-['Inter'] leading-6">{item}</span>
                </div>
              ))}
            </div>
          </div>

          {/* Commitment */}
          <div className="bg-[#FFF5F5] rounded-xl outline outline-2 outline-offset-[-2px] outline-[#E31E24] p-8 flex flex-col items-center text-center">
            <span className="text-[#E31E24] text-5xl font-normal font-['Inter'] leading-[76.80px] mb-2">
              📅
            </span>
            <h3 className="text-[#E31E24] text-2xl font-bold font-['Inter'] leading-9 mb-4">
              Commitment
            </h3>
            <div className="w-full flex flex-col gap-2 text-left">
              <div className="flex items-center gap-2">
                <span className="text-[#E31E24] text-base font-bold font-['Inter'] leading-6">•</span>
                <span className="text-[#333333] text-base font-normal font-['Inter'] leading-6">
                  Updates published as certifications are awarded
                </span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
