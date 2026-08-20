import React from 'react';
import Link from 'next/link';
import Image from 'next/image';

const flavors = [
  { title: 'Afro-Caribbean Roots', description: 'Bold jerk spices, tropical heat, and island soul that transport you to paradise with every bite.', image: '/z1.png' },
  { title: 'Southern American Heritage', description: 'Classic comfort with modern twists.\nButtermilk, honey, and that perfect\ncrispy crunch.', image: '/z2.png' },
  { title: 'Latin & Mediterranean Fusion', description: 'Smoky paprika, zesty citrus, and\nherbs that dance on your palate\nwith vibrant energy.', image: '/z3.png' },
  { title: 'Global Classics &\nComforts', description: 'Timeless flavors from around the\nworld, reimagined for the modern\npalate.', image: '/z4.png' },
  { title: 'Asian Heat & Sweet', description: 'Perfect balance of fire and\nsweetness with ginger, soy, and\nchili that creates magic.', image: '/z5.png' },
];

function FlavorCard({ flavor, descTop }: { flavor: typeof flavors[0]; descTop: string }) {
  return (
    <div className="w-[320px] h-[346px] bg-white rounded-[20px] overflow-hidden relative">
      <div className="w-20 h-20 left-[119px] top-[42px] absolute bg-gradient-to-br from-[#E31E24] to-amber-500 rounded-[40px] overflow-hidden relative">
        <Image src={flavor.image} alt={flavor.title} fill className="object-cover" />
      </div>
      <div className="absolute left-[34px] top-[147px] w-64 text-center">
        <h3 className="text-zinc-800 text-2xl font-bold font-['Inter'] leading-10 whitespace-pre-line">{flavor.title}</h3>
      </div>
      <div className={`absolute left-[37px] ${descTop} w-60 text-center`}>
        <p className="text-stone-500 text-base font-normal font-['Inter'] leading-6 whitespace-pre-line">{flavor.description}</p>
      </div>
    </div>
  );
}

export default function FlavorPalettesSection() {
  return (
    <section className="relative w-full bg-[#FFF8F0]">
      <div className="max-w-[1440px] mx-auto px-[20px] pt-[100px] pb-[100px]">
        <h2 className="text-center text-[#E31E24] text-3xl font-bold font-['Inter'] leading-[76.80px]">Discover Your Flavor Palettes</h2>
        <p className="text-center text-stone-500 text-xl font-normal font-['Inter'] leading-8 mt-[-5px]">Inspired by cultures. Curated for cravings. Crafted for the world.</p>

        <div className="flex justify-center gap-6 mt-[57px]">
          <FlavorCard flavor={flavors[0]} descTop="top-[199px]" />
          <FlavorCard flavor={flavors[1]} descTop="top-[238px]" />
          <FlavorCard flavor={flavors[2]} descTop="top-[238px]" />
        </div>

        <div className="flex justify-center gap-6 mt-6">
          <FlavorCard flavor={flavors[3]} descTop="top-[238px]" />
          <FlavorCard flavor={flavors[4]} descTop="top-[199px]" />
        </div>

        <div className="mt-[80px] w-[1320px] h-[384px] mx-auto bg-gradient-to-br from-[#E31E24] to-[#FF8C00] rounded-[30px] flex flex-col items-center justify-center">
          <h3 className="text-white text-3xl font-bold font-['Inter'] leading-[64px]">Not sure which flavor calls to you?</h3>
          <p className="text-white/90 text-3xl font-normal font-['Inter'] leading-8 text-center px-[192px]">Take our personalized flavor quiz and discover your perfect match</p>
          <Link href="#" className="mt-[40px] w-48 h-14 bg-white rounded-full shadow-[0px_10px_30px_0px_rgba(0,0,0,0.30)] flex items-center justify-center">
            <span className="text-[#E31E24] text-lg font-bold font-['Inter'] leading-6">Take Flavor Quiz</span>
          </Link>
        </div>
      </div>
    </section>
  );
}
