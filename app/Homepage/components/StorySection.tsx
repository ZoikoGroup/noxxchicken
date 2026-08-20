import React from 'react';
import Image from 'next/image';

const categories = [
  { name: 'Sandwiches', active: true },
  { name: 'Tenders', active: false },
  { name: 'Wings', active: false },
  { name: 'Rice Bowls', active: false },
  { name: 'Platters', active: false },
];

export default function StorySection() {
  return (
    <section className="relative w-full bg-white">
      <div className="max-w-[1440px] mx-auto pt-[60px] pb-[80px]">
        {/* Title */}
        <h2 className="text-center text-[#E31E24] text-3xl font-bold font-['Inter'] leading-[76.80px]">
          Signature Meals &amp; Custom Combos
        </h2>
        <p className="text-center text-stone-500 text-xl font-normal font-['Inter'] leading-8">
          Every meal crafted with fresh chicken, natural spices, and no MSG
        </p>

        {/* Category Tabs */}
        <div className="mt-[22px] w-[600px] h-16 mx-auto bg-neutral-100 rounded-[50px] relative">
          <div className="absolute left-[5px] top-[5px] w-32 h-14 bg-gradient-to-r from-[#E31E24] to-amber-500 rounded-[45px] shadow-[0px_5px_15px_0px_rgba(227,30,36,0.30)] flex items-center justify-center">
            <span className="text-white text-sm font-bold font-['Inter'] leading-6">Sandwiches</span>
          </div>
          <div className="absolute left-[155px] top-[5px] w-24 h-14 rounded-[45px] flex items-center justify-center">
            <span className="text-stone-500 text-sm font-bold font-['Inter'] leading-6">Tenders</span>
          </div>
          <div className="absolute left-[258px] top-[5px] w-24 h-14 rounded-[45px] flex items-center justify-center">
            <span className="text-stone-500 text-sm font-bold font-['Inter'] leading-6">Wings</span>
          </div>
          <div className="absolute left-[350px] top-[5px] w-32 h-14 rounded-[45px] flex items-center justify-center">
            <span className="text-stone-500 text-sm font-bold font-['Inter'] leading-6">Rice Bowls</span>
          </div>
          <div className="absolute left-[475px] top-[5px] w-24 h-14 rounded-[45px] flex items-center justify-center">
            <span className="text-stone-500 text-sm font-bold font-['Inter'] leading-6">Platters</span>
          </div>
        </div>

        {/* Images */}
        <div className="mt-[22px] mx-auto w-[858px] relative">
          <div className="w-[858px] h-[570px] relative">
            <Image
              src="/Burger.png"
              alt="Signature Chicken Sandwiches"
              fill
              className="object-cover"
            />
          </div>
          <div className="w-[858px] h-[334px] relative -mt-[334px] rounded-bl-[70px] rounded-br-[70px] overflow-hidden">
            <Image
              src="/Burger.png"
              alt="Signature Meals Combo"
              fill
              className="object-cover"
            />
          </div>
        </div>
      </div>
    </section>
  );
}
