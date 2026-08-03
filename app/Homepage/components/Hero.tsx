import React from 'react';
import Image from 'next/image';
import Link from 'next/link';

const locations = [
  'New York', 'Orlando', 'Miami', 'Atlanta', 'Houston', 
  'Dallas', 'Charlotte', 'London', 'Birmingham', 'Manchester', 'Bristol', 'Jamaica'
];

export default function Hero() {
  return (
    <section className="relative w-full min-h-[700px] lg:min-h-[850px] bg-gradient-to-br from-[#E31E24] via-red-600 to-amber-500 overflow-hidden flex flex-col justify-between pt-12 lg:pt-16">
      
      {/* Background Decorative Overlay Patterns */}
      <div className="absolute inset-0 pointer-events-none overflow-hidden">
        <div className="absolute top-0 right-0 w-[80%] h-72 bg-white/5 blur-2xl" />
        <div className="absolute inset-0 bg-gradient-to-br from-red-600/90 to-amber-500/90" />
      </div>

      {/* Main Content Container */}
      <div className="relative z-10 max-w-[1440px] mx-auto w-full px-6 lg:px-16 grid grid-cols-1 lg:grid-cols-12 gap-12 items-center flex-1 my-auto">
        
        {/* Left Content Column */}
        <div className="lg:col-span-6 flex flex-col justify-center text-left">
          {/* Main Headline */}
          <h1 className="text-white text-4xl sm:text-5xl lg:text-[52px] font-bold font-sans leading-[1.15] tracking-tight drop-shadow-[2px_2px_4px_rgba(0,0,0,0.30)]">
            Born from fire <span className="font-normal">|</span> Made for every flavor lover on Earth.
          </h1>

          {/* Subtitle */}
          <p className="text-white/95 text-lg sm:text-xl font-medium font-sans leading-relaxed mt-4 max-w-lg">
            Experience global flavors crafted with passion, served with fire.
          </p>

          {/* Action Buttons */}
          <div className="flex flex-wrap items-center gap-4 mt-8">
            <Link
              href="#"
              className="inline-flex items-center justify-center h-14 px-8 bg-white text-[#E31E24] font-bold text-base rounded-full shadow-[0px_10px_30px_0px_rgba(0,0,0,0.30)] hover:bg-gray-50 transition-all transform active:scale-95"
            >
              Order Now
            </Link>

            <Link
              href="#"
              className="inline-flex items-center justify-center h-14 px-8 text-white font-bold text-base rounded-full border-2 border-white hover:bg-white/10 transition-all transform active:scale-95"
            >
              Discover Your Flavor
            </Link>
          </div>

          {/* Location Input Box */}
          <div className="mt-8 w-full max-w-[540px]">
            <div className="p-2.5 bg-white/10 rounded-2xl border border-white/20 backdrop-blur-md shadow-lg">
              <div className="relative w-full h-12 bg-white rounded-xl overflow-hidden flex items-center px-4">
                <input
                  type="text"
                  placeholder="Start with your location (ZIP/Postcode)"
                  className="w-full text-neutral-800 placeholder-neutral-400 text-base font-normal bg-transparent outline-none"
                />
              </div>
            </div>
          </div>
        </div>

        {/* Right Column - Layered Image Cards */}
        <div className="lg:col-span-6 relative h-[420px] sm:h-[500px] w-full flex items-center justify-center">
          
          {/* Card 1: Fresh Daily (Left Layer) */}
          <div className="absolute left-2 sm:left-6 top-6 sm:top-10 w-64 sm:w-80 h-64 sm:h-80 -rotate-6 rounded-[20px] shadow-[0px_20px_40px_0px_rgba(0,0,0,0.30)] overflow-hidden transition-transform hover:scale-105 duration-300 z-10">
            <div className="relative w-full h-full bg-gradient-to-tr from-amber-500 to-yellow-400">
              <Image
                src="/chicken.png"
                alt="Fresh Daily"
                fill
                className="object-cover rounded-[20px]"
              />
              <div className="absolute bottom-0 inset-x-0 h-20 bg-black/70 flex items-center justify-center">
                <span className="text-white text-lg sm:text-xl font-bold font-sans">Fresh Daily</span>
              </div>
            </div>
          </div>

          {/* Card 2: Signature Chicken (Top Right Layer) */}
          <div className="absolute right-2 sm:right-6 top-0 w-64 sm:w-80 h-64 sm:h-80 rotate-6 rounded-[20px] shadow-[0px_20px_40px_0px_rgba(0,0,0,0.30)] overflow-hidden transition-transform hover:scale-105 duration-300 z-20">
            <div className="relative w-full h-full bg-gradient-to-tr from-amber-500 to-yellow-400">
              <Image
                src="/chicken.png"
                alt="Signature Chicken"
                fill
                className="object-cover rounded-[20px]"
              />
              <div className="absolute bottom-0 inset-x-0 h-20 bg-black/70 flex items-center justify-center">
                <span className="text-white text-lg sm:text-xl font-bold font-sans">Signature Chicken</span>
              </div>
            </div>
          </div>

          {/* Card 3: Global Flavors (Bottom Right Layer) */}
          <div className="absolute right-8 sm:right-16 bottom-2 w-64 sm:w-80 h-64 sm:h-80 rotate-0 rounded-[20px] shadow-[0px_20px_40px_0px_rgba(0,0,0,0.30)] overflow-hidden transition-transform hover:scale-105 duration-300 z-30">
            <div className="relative w-full h-full bg-gradient-to-tr from-amber-500 to-yellow-400">
              <Image
                src="/chicken.png"
                alt="Global Flavors"
                fill
                className="object-cover rounded-[20px]"
              />
              <div className="absolute bottom-0 inset-x-0 h-16 bg-black/70 flex items-center justify-center">
                <span className="text-white text-lg sm:text-xl font-bold font-sans">Global Flavors</span>
              </div>
            </div>
          </div>

        </div>

      </div>

      {/* Bottom Ticker Bar - City Locations */}
      <div className="relative z-10 w-full bg-gradient-to-r from-black/40 via-black/20 to-black/40 py-3 mt-12 border-t border-white/10 overflow-x-auto scrollbar-none">
        <div className="max-w-[1440px] mx-auto px-6 flex items-center justify-between min-w-max gap-4 text-white text-sm font-bold font-sans">
          {locations.map((city, index) => (
            <React.Fragment key={city}>
              <span className="hover:text-amber-300 cursor-pointer transition-colors whitespace-nowrap">
                {city}
              </span>
              {index < locations.length - 1 && (
                <span className="text-white/40 font-normal">|</span>
              )}
            </React.Fragment>
          ))}
        </div>
      </div>

    </section>
  );
}