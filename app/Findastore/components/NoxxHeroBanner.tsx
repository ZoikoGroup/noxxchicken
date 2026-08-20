import Image from 'next/image';

export default function NoxxHeroBanner() {
  return (
    <section className="w-screen relative left-1/2 right-1/2 -ml-[50vw] -mr-[50vw] bg-gradient-to-r from-[#E31F24] to-[#FF8C00] text-white m-0 p-0 overflow-hidden">
      {/* Background radial highlight */}
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_70%_30%,rgba(255,255,255,0.12)_0%,transparent_50%)] pointer-events-none" />

      {/* Centered content block */}
      <div className="relative z-10 max-w-[1440px] min-h-[480px] mx-auto px-6 sm:px-12 xl:px-16 py-10 lg:py-12 flex flex-col lg:flex-row items-center justify-between gap-8">
        {/* Left Column */}
        <div className="w-full lg:max-w-[604px] flex flex-col justify-center">
          <h1 className="text-3xl sm:text-4xl lg:text-[48px] font-bold leading-tight lg:leading-[57.6px] font-sans text-white">
            Your Noxx Chicken, Just <br className="hidden sm:inline" /> Around the Corner
          </h1>

          <p className="text-base sm:text-lg lg:text-[18px] opacity-95 leading-relaxed sm:leading-[32px] font-normal mt-4 text-white/95">
            Hey Jordan, your nearest Noxx Chicken is just 0.8 miles away — ready in 12 minutes. Discover the closest location and experience flavors that travel with you.
          </p>

          <div className="flex flex-wrap items-center gap-4 mt-8">
            <button
              type="button"
              className="w-[176px] h-[44px] bg-white text-[#E31F24] text-[16px] font-semibold rounded-md hover:bg-gray-100 transition-colors shadow-sm flex items-center justify-center"
            >
              Use My Location
            </button>

            <button
              type="button"
              className="w-[160px] h-[44px] bg-[#FF8C00] text-white text-[16px] font-semibold rounded-md hover:bg-[#e07b00] transition-colors shadow-sm flex items-center justify-center"
            >
              Search by City
            </button>
          </div>
        </div>

        {/* Right Column Image */}
        <div className="relative w-full lg:w-[580px] xl:w-[637px] h-[300px] sm:h-[384px] bg-white rounded-lg overflow-hidden flex-shrink-0 shadow-xl">
          <Image
            src="/all.png"
            alt="Noxx Chicken Store"
            fill
            sizes="(max-width: 1024px) 100vw, 637px"
            className="object-cover object-center"
            priority
          />
        </div>
      </div>
    </section>
  );
}