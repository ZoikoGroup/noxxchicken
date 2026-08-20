import React from 'react';
import Link from 'next/link';
import Image from 'next/image';

const testimonials = [
  { name: 'Sarah M.', location: 'London, UK', quote: <>The Jerk Fire Sandwich is<br/>absolutely incredible! The flavors<br/>transport me straight to Jamaica<br/>every single time.</>, avatar: '/x1.png' },
  { name: 'Marcus J.', location: 'Miami, FL', quote: <>Finally found a place that does<br/>authentic Caribbean flavors right.<br/>The spice level is perfect!</>, avatar: '/x2.png' },
  { name: 'Emily R.', location: 'Toronto, CA', quote: <>Best chicken tenders I&apos;ve ever had!<br/>The Asian Heat & Sweet flavor is<br/>addictive.</>, avatar: '/x3.png' },
  { name: 'David L.', location: 'Birmingham, UK', quote: <>Love the global fusion approach.<br/>Something new to try every visit!</>, avatar: '/x4.png' },
];

export default function TestimonialsSection() {
  return (
    <section className="relative w-full bg-orange-200 py-[60px]">
      <div className="max-w-[1440px] mx-auto px-[58px]">
        <h2 className="text-center text-[#E31E24] text-3xl font-bold font-['Times_New_Roman']">
          What Our Fans Say
        </h2>
        <p className="text-center text-stone-500 text-xl font-normal font-['Times_New_Roman'] mt-[8px]">
          Real stories from flavor lovers around the world
        </p>

        <div className="flex gap-[45px] mt-[66px] justify-center">
          {testimonials.map((t) => (
            <div key={t.name} className="w-[288px] h-[288px] bg-white rounded-[20px] shadow-[0px_10px_30px_0px_rgba(0,0,0,0.10)] p-[30px] flex flex-col">
              <div className="w-14 h-14 rounded-[30px] overflow-hidden relative">
                <Image src={t.avatar} alt={t.name} fill className="object-cover" />
              </div>
              <p className="text-black text-lg font-normal italic font-['Times_New_Roman'] leading-7 mt-[18px] flex-1">
                &quot;{t.quote}&quot;
              </p>
              <div className="flex items-center gap-2 mt-2">
                <span className="text-[#E31E24] text-base font-bold font-['Times_New_Roman']">{t.name}</span>
                <span className="text-stone-500 text-sm font-normal font-['Times_New_Roman']">{t.location}</span>
              </div>
            </div>
          ))}
        </div>

        <div className="flex justify-center mt-[60px]">
          <Link href="#" className="w-64 h-12 bg-[#E31E24] rounded-full flex items-center justify-center">
            <span className="text-white text-base font-bold font-['Times_New_Roman']">Share Your Flavor Moment</span>
          </Link>
        </div>
      </div>
    </section>
  );
}
