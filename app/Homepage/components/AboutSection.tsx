import React from 'react';
import Image from 'next/image';

const features = [
  { icon: '/dish.png', title: 'Fresh Chicken', desc: <>Never frozen, always<br/>fresh</> },
  { icon: '/leavess.png', title: 'Natural Spices', desc: <>Authentic global<br/>seasonings</> },
  { icon: '/wrong.png', title: 'No MSG', desc: <>Pure flavor, <br/>no shortcuts</> },
  { icon: '/fire.png', title: 'Cooked Fresh', desc: <>Made to order every<br/>time</> },
  { icon: '/0.png', title: <>Inclusive<br/>Options</>, desc: <>Something for<br/>everyone</> },
];

export default function AboutSection() {
  return (
    <section className="relative w-full h-[743px] bg-gradient-to-br from-zinc-900 to-zinc-800 overflow-hidden">
      <div className="max-w-[1440px] mx-auto h-full flex flex-col items-center px-[81px]">
        <h2 className="text-[#E31E24] text-3xl font-bold font-['Inter'] leading-[76.80px] text-center mt-[28px]">
          Bold by Nature, Global by Design
        </h2>

        <p className="text-white text-lg font-normal font-['Inter'] leading-9 text-center opacity-90 max-w-[1021px] mt-0">
          Born from a passion for bringing the world&apos;s greatest flavors together, NoxxChicken<br/>
          represents more than just food—we&apos;re a celebration of global culture, community, and the<br/>
          universal love for perfectly crafted chicken.
        </p>

        <p className="text-white text-lg font-normal font-['Inter'] leading-9 text-center opacity-90 max-w-[1021px] mt-[33px]">
          From our roots in the Caribbean to kitchens across the globe, we&apos;ve mastered the art of<br/>
          combining traditional techniques with modern innovation, creating experiences that honor<br/>
          heritage while embracing the future.
        </p>

        <div className="flex justify-center gap-[25px] mt-[60px]">
          {features.map((f) => (
            <div key={String(f.title)} className="w-[176px] h-[256px] bg-white/10 rounded-[20px] outline outline-1 outline-offset-[-1px] outline-white/10 backdrop-blur-[5px] flex flex-col items-center">
              <div className="w-14 h-16 mt-[26px] relative">
                <Image src={f.icon} alt="icon" fill className="object-contain" />
              </div>
              <span className="text-white text-lg font-bold font-['Inter'] leading-7 mt-[20px] text-center">{f.title}</span>
              <span className="text-white/80 text-sm font-normal font-['Inter'] leading-6 mt-2 text-center px-4">{f.desc}</span>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
