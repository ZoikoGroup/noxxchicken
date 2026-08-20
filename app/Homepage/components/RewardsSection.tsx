import React from 'react';
import Link from 'next/link';

const tiers = [
  {
    name: 'Bronze',
    icon: '🥉',
    bg: 'bg-red-400',
    outline: 'outline-amber-600',
    textColor: 'text-black',
    perks: ['Earn 1 point per $1 spent', 'Birthday surprise', 'Exclusive offers'],
    cta: 'Join for free',
    ctaBg: 'bg-white',
    ctaText: 'text-black',
  },
  {
    name: 'Gold',
    icon: '🥇',
    bg: 'bg-yellow-400',
    outline: 'outline-yellow-400',
    textColor: 'text-black',
    perks: ['Earn 1.5 points per $1 spent', 'Birthday meal deal', 'Monthly surprise drops', 'Skip-the-line privileges'],
    cta: 'Spend $200+ annually',
    ctaBg: 'bg-white',
    ctaText: 'text-black',
  },
  {
    name: 'NoxxElite',
    icon: '👑',
    bg: 'bg-gradient-to-br from-[#E31E24] to-amber-500',
    outline: 'outline-[#E31E24]',
    textColor: 'text-white',
    perks: ['Earn 2 points per $1 spent', 'VIP birthday experience', 'Weekly surprise drops', 'Priority everything', 'Exclusive menu previews'],
    cta: 'Spend $500+ annually',
    ctaBg: 'bg-white',
    ctaText: 'text-[#E31E24]',
  },
];

export default function RewardsSection() {
  return (
    <section className="relative w-full bg-white py-[69px]">
      <div className="max-w-[1440px] mx-auto px-[150px]">
        {/* Title */}
        <h2 className="text-center text-[#E31E24] text-3xl font-bold font-['Times_New_Roman']">
          Join  NoxxRewards™ Loyalty Program
        </h2>
        <p className="text-center text-stone-500 text-xl font-normal font-['Times_New_Roman'] mt-[6px]">
          Earn rewards with every bite, unlock exclusive perks
        </p>

        {/* Tier Cards */}
        <div className="flex justify-center gap-[39px] mt-[50px]">
          {tiers.map((tier) => (
            <div key={tier.name} className={`w-[384px] h-[540px] ${tier.bg} rounded-3xl outline outline-[3px] outline-offset-[-3px] ${tier.outline} overflow-hidden flex flex-col`}>
              <span className={`text-5xl font-normal font-['Times_New_Roman'] text-center mt-[27px] block`}>{tier.icon}</span>
              <h3 className={`text-3xl font-bold font-['Times_New_Roman'] text-center mt-[10px] ${tier.textColor}`}>{tier.name}</h3>
              <div className="mt-[20px] px-[33px] space-y-[10px]">
                {tier.perks.map((perk) => (
                  <p key={perk} className={`text-xl font-normal font-['Times_New_Roman'] ${tier.textColor}`}>
                    • {perk}
                  </p>
                ))}
              </div>
              <div className="mt-auto w-full h-16 bg-white rounded-[10px] flex items-center justify-center">
                <span className={`text-xl font-bold font-['Times_New_Roman'] ${tier.ctaText}`}>{tier.cta}</span>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
