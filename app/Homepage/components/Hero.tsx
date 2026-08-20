import React from 'react';
import Image from 'next/image';
import Link from 'next/link';

export default function Hero() {
  return (
    <section className="relative w-full h-[900px] overflow-hidden bg-gradient-to-br from-[#E31E24] to-[#FF8C00]">
      {/* Background Decorative Overlays */}
      <div className="absolute inset-0 pointer-events-none overflow-hidden">
        <div className="absolute w-full h-72 top-[1152px] bg-white/10" />
        <div className="absolute w-[1152px] h-72 left-0 top-0 bg-white/5" />
        <div className="absolute inset-0 bg-gradient-to-br from-[#E31E24]/90 to-[#FF8C00]/90" />
      </div>

      {/* Main Content Area */}
      <div className="relative z-10 w-full max-w-[1440px] mx-auto h-full px-[81px]">
        <div className="relative w-full h-[600px] top-[150px]">

          {/* Headline */}
          <div className="absolute left-[20px] top-[12px] w-[558px] z-20">
            <h1 className="text-white text-5xl font-bold           leading-[70.40px] [text-shadow:_2px_2px_4px_rgb(0_0_0_/_0.30)]">
              Born from fire | Made for every flavor lover on Earth.
            </h1>
          </div>

          {/* Subtitle */}
          <p className="absolute left-[20px] top-[262px] w-[485px] text-white/95 text-xl font-medium           leading-8 z-20">
            Experience global flavors crafted with passion,<br />served with fire.
          </p>

          {/* Order Now Button */}
          <Link
            href="#"
            className="absolute left-[20px] top-[363px] inline-flex items-center justify-center w-40 h-14 bg-white text-[#E31E24] text-base font-bold           leading-6 rounded-full shadow-[0px_10px_30px_0px_rgba(0,0,0,0.30)] hover:shadow-[0px_12px_36px_0px_rgba(0,0,0,0.40)] transition-all z-20"
          >
            Order Now
          </Link>

          {/* Discover Your Flavor Button */}
          <Link
            href="#"
            className="absolute left-[203px] top-[363px] inline-flex items-center justify-center w-60 h-14 text-white text-base font-bold           leading-6 rounded-full border-2 border-white hover:bg-white/10 transition-all z-20"
          >
            Discover Your Flavor
          </Link>

          {/* Location Search Box */}
          <div className="absolute left-[20px] top-[463px] w-[579px] h-24 relative bg-white/10 rounded-2xl outline outline-1 outline-offset-[-1px] outline-white/20 backdrop-blur-[5px] z-20">
            <div className="w-[537px] h-12 left-[21px] top-[21px] absolute bg-white rounded-[10px] overflow-hidden">
              <div className="absolute left-[15px] top-[15px] overflow-hidden">
                <input
                  type="text"
                  placeholder="Start with your location (ZIP/Postcode)"
                  className="w-72 h-4 text-neutral-400 text-base font-normal font-['Arial'] bg-transparent outline-none placeholder-neutral-400"
                />
              </div>
            </div>
          </div>

          {/* Card 1: Fresh Daily */}
          <div className="absolute left-[610px] top-[73px] w-[384px] h-[384px] -rotate-[4.99deg] origin-top-left rounded-[20px] shadow-[0px_20px_40px_0px_rgba(0,0,0,0.30)] overflow-hidden z-10">
            <Image src="/c1.png" alt="Fresh Daily" fill className="object-cover rounded-[20px]" />
            <div className="absolute bottom-0 inset-x-0 h-14 bg-black/70 rounded-bl-[20px] rounded-br-[20px] flex items-center justify-center overflow-hidden">
              <span className="text-white text-xl font-bold font-['Inter'] leading-8">Fresh Daily</span>
            </div>
          </div>

          {/* Card 2: Signature Chicken */}
          <div className="absolute left-[944px] top-[-95px] w-[384px] h-[384px] rotate-[5.67deg] origin-top-left opacity-90 rounded-[20px] shadow-[0px_20px_40px_0px_rgba(0,0,0,0.30)] overflow-hidden z-30">
            <Image src="/c2.png" alt="Signature Chicken" fill className="object-cover rounded-[20px]" />
            <div className="absolute bottom-0 inset-x-0 h-14 bg-black/70 rounded-bl-[20px] rounded-br-[20px] flex items-center justify-center overflow-hidden">
              <span className="text-white text-xl font-bold font-['Inter'] leading-8">Signature Chicken</span>
            </div>
          </div>

          {/* Card 3: Global Flavors */}
          <div className="absolute left-[880px] top-[248px] w-[320px] h-[320px] rounded-[20px] shadow-[0px_20px_40px_0px_rgba(0,0,0,0.30)] overflow-hidden z-20">
            <Image src="/c3.png" alt="Global Flavors" fill className="object-cover rounded-[20px]" />
            <div className="absolute bottom-0 inset-x-0 h-14 bg-black/70 rounded-bl-[20px] rounded-br-[20px] flex items-center justify-center overflow-hidden">
              <span className="text-white text-xl font-bold font-['Inter'] leading-8">Global Flavors</span>
            </div>
          </div>

        </div>
      </div>      {/* Bottom City Locations Bar */}
      <div className="absolute bottom-0 left-0 w-full h-20 z-30">
        <div className="absolute inset-0 bg-black/10" />
        <div className="absolute inset-0 w-full max-w-[1440px] mx-auto">
          <span className="absolute left-[71px] top-[40px] text-white text-sm font-bold           leading-6">New York</span>
          <span className="absolute left-[189px] top-[40px] text-white text-sm font-bold           leading-6">Orlando</span>
          <span className="absolute left-[296px] top-[40px] text-white text-sm font-bold           leading-6">Miami</span>
          <span className="absolute left-[392px] top-[40px] text-white text-sm font-bold           leading-6">Atlanta</span>
          <span className="absolute left-[496px] top-[40px] text-white text-sm font-bold           leading-6">Houston</span>
          <span className="absolute left-[609px] top-[40px] text-white text-sm font-bold           leading-6"> Dallas</span>
          <span className="absolute left-[709px] top-[40px] text-white text-sm font-bold           leading-6">Charlotte</span>
          <span className="absolute left-[828px] top-[40px] text-white text-sm font-bold           leading-6">London</span>
          <span className="absolute left-[934px] top-[40px] text-white text-sm font-bold           leading-6">Birmingham</span>
          <span className="absolute left-[1071px] top-[40px] text-white text-sm font-bold           leading-6"> Manchester</span>
          <span className="absolute left-[1211px] top-[40px] text-white text-sm font-bold           leading-6">Bristol</span>
          <span className="absolute left-[1310px] top-[40px] text-white text-sm font-bold           leading-6">Jamaica</span>
          <span className="absolute left-[159px] top-[40px] text-white text-sm font-bold           leading-6">|</span>
          <span className="absolute left-[266px] top-[40px] text-white text-sm font-bold           leading-6">|</span>
          <span className="absolute left-[362px] top-[40px] text-white text-sm font-bold           leading-6">|</span>
          <span className="absolute left-[466px] top-[40px] text-white text-sm font-bold           leading-6">|</span>
          <span className="absolute left-[579px] top-[40px] text-white text-sm font-bold           leading-6">|</span>
          <span className="absolute left-[679px] top-[40px] text-white text-sm font-bold           leading-6">|</span>
          <span className="absolute left-[798px] top-[40px] text-white text-sm font-bold           leading-6">|</span>
          <span className="absolute left-[904px] top-[40px] text-white text-sm font-bold           leading-6">|</span>
          <span className="absolute left-[1041px] top-[40px] text-white text-sm font-bold font-'Inter' leading-6">|</span>
          <span className="absolute left-[1181px] top-[40px] text-white text-sm font-bold           leading-6">|</span>
          <span className="absolute left-[1280px] top-[40px] text-white text-sm font-bold           leading-6">|</span>
        </div>
      </div>

    </section>
  );
}
