import React from 'react';
import Link from 'next/link';
import Image from 'next/image';

const videos = [
  { title: 'The Art of Global Fusion', desc: 'Discover how our chefs blend authentic spices from around the world', duration: '8:45', image: '/z4.png' },
  { title: 'From Dream to Reality: Miami Story', desc: 'Follow Marcus as he opens his first NoxxChicken location', duration: '12:30', image: '/z5.png' },
  { title: 'Flavor Memories: London Edition', desc: 'Fans share what NoxxChicken means to them', duration: '6:20', image: '/z1.png' },
];

export default function NoxxTvSection() {
  return (
    <section className="relative w-full bg-gradient-to-br from-zinc-900 to-zinc-800 py-[65px]">
      <div className="max-w-[1440px] mx-auto">
        {/* Title */}
        <h2 className="text-center text-[#E31E24] text-3xl font-bold font-['Times_New_Roman']">
          NoxxTV – See the Flavor Rise™
        </h2>
        <p className="text-center text-white text-xl font-normal font-['Times_New_Roman'] mt-[5px]">
          Behind-the-scenes stories, franchise journeys, and fan experiences
        </p>

        {/* Video Cards */}
        <div className="flex justify-center gap-[45px] mt-[50px]">
          {videos.map((v) => (
            <div key={v.title} className="w-[320px] h-[384px] bg-white rounded-[20px] backdrop-blur-[5px] overflow-hidden">
              <div className="w-full h-[192px] relative">
                <Image src={v.image} alt={v.title} fill className="object-cover" />
              </div>
              <div className="p-5">
                <h3 className="text-black text-base font-bold font-['Times_New_Roman']">{v.title}</h3>
                <p className="text-black/80 text-sm font-normal font-['Times_New_Roman'] mt-2">{v.desc}</p>
                <div className="mt-3 w-10 h-5 bg-[#E31E24]/80 rounded-lg flex items-center justify-center">
                  <span className="text-white text-xs font-bold font-['Times_New_Roman']">{v.duration}</span>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* CTA */}
        <div className="flex justify-center mt-[50px]">
          <Link href="#" className="w-[208px] h-12 bg-white rounded-full shadow-[0px_10px_30px_0px_rgba(0,0,0,0.30)] flex items-center justify-center">
            <span className="text-[#E31E24] text-base font-bold font-['Times_New_Roman']">Watch All Episodes</span>
          </Link>
        </div>
      </div>
    </section>
  );
}
