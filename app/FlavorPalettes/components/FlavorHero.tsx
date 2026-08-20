import Image from 'next/image';

export default function FlavorHero() {
  return (
    <section className="relative w-full min-h-[480px] overflow-hidden bg-gradient-to-r from-[#E31E24] via-amber-500 to-amber-500 font-sans">
      {/* Background Radial Glow */}
      <div 
        className="absolute inset-0 pointer-events-none" 
        style={{
          background: 'radial-gradient(circle at 30% 70%, rgba(255, 255, 255, 0.1) 0%, rgba(255, 255, 255, 0) 50%)'
        }}
      />

      {/* Content Container - Centered within 1440px */}
      <div className="relative z-10 max-w-[1440px] mx-auto flex flex-col lg:flex-row items-center justify-between gap-8 px-6 py-10 lg:px-16 lg:py-12 min-h-[480px]">
        {/* Text & Call-to-Actions */}
        <div className="w-full lg:max-w-[600px] text-white flex flex-col justify-center">
          <h1 className="text-3xl sm:text-4xl lg:text-5xl font-bold leading-[1.2] lg:leading-[57.6px]">
            Discover Your Perfect<br className="hidden sm:block" /> Flavor Palette
          </h1>

          <p className="mt-4 text-base sm:text-lg opacity-90 leading-relaxed lg:leading-8 font-light">
            Jordan, your Flavor Palette leans Spicy-Savory. Want to explore Sweet-Zesty next? Uncover the science behind our ginger fusion flavor DNA and find your personal taste identity.
          </p>

          <div className="mt-7 flex flex-wrap items-center gap-4">
            <button className="h-11 px-6 bg-[#E31E24] text-white font-semibold text-base rounded-md border border-white hover:bg-[#c4171d] transition-colors cursor-pointer">
              Take the Flavor Quiz
            </button>
            <button className="h-11 px-6 bg-white text-[#E31E24] font-semibold text-base rounded-md hover:bg-gray-100 transition-colors cursor-pointer">
              Explore Signature Palettes
            </button>
          </div>
        </div>

        {/* Hero Image Container */}
        <div className="relative w-full lg:w-[637px] h-[300px] sm:h-[350px] lg:h-[384px] bg-white rounded-md overflow-hidden flex-shrink-0 shadow-md">
          <Image
            src="/juices.png"
            alt="Fresh natural colorful organic juices and fruits"
            fill
            priority
            className="object-cover"
          />
        </div>
      </div>
    </section>
  );
}