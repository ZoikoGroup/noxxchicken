import Image from 'next/image';

export default function HeroSection() {
  return (
    <section className="relative w-full overflow-hidden bg-gradient-to-r from-[#E52722] via-[#FF8C00] to-[#FF8C00] text-white">
      {/* Background Radial Overlay */}
      <div 
        aria-hidden="true" 
        className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_at_30%_70%,rgba(255,255,255,0.12),transparent_50%)]" 
      />

      <div className="relative mx-auto flex w-full max-w-[1440px] flex-col items-center justify-between px-6 py-12 lg:h-[595px] lg:flex-row lg:py-0 lg:pl-[92px] lg:pr-[42px]">
        
        {/* Left Content Column (Figma Width: 628.42px) */}
        <div className="flex w-full flex-col justify-center lg:w-[628px] lg:shrink-0">
          <h1 className="text-4xl font-bold leading-tight sm:text-5xl lg:text-[48px] lg:leading-[57.6px]">
            Born From Bold Flavors.<br />
            Driven by Community.
          </h1>

          <p className="mt-[38px] text-base font-light text-white/95 sm:text-lg lg:text-[18px] lg:leading-[32px]">
            From a single street food stall in Kingston to a global QSR sensation, Noxx<br className="hidden lg:block" />
            Chicken began with one vision: to craft bold, innovative flavors that<br className="hidden lg:block" />
            celebrate culture, heritage, and togetherness. Every dish tells a story — a<br className="hidden lg:block" />
            story of home, community, and culinary creativity.
          </p>

          {/* CTA Buttons (Figma Gap from Paragraph: 46px, Button Gap: 24px) */}
          <div className="mt-[46px] flex flex-wrap items-center gap-[24px]">
            <button
              type="button"
              className="inline-flex h-[44px] w-[192px] items-center justify-center rounded-md bg-white text-base font-semibold text-[#E52722] shadow-sm transition hover:bg-gray-100 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white"
            >
              Explore Our Journey
            </button>
            <button
              type="button"
              className="inline-flex h-[44px] w-[160px] items-center justify-center rounded-md bg-[#FF8C00] text-base font-semibold text-white shadow-sm outline outline-1 outline-offset-[-1px] outline-white transition hover:bg-[#e07b00] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white"
            >
              Taste the Story
            </button>
          </div>
        </div>

        {/* Right Image Column (Figma Width: 637px, Height: 460px, Gap: 41px) */}
        <div className="mt-10 w-full lg:mt-0 lg:h-[460px] lg:w-[637px] lg:shrink-0">
          <div className="relative h-full min-h-[300px] w-full overflow-hidden bg-white shadow-2xl lg:min-h-0">
            <Image
              src="/chefs.png"
              alt="Noxx Chicken Chefs"
              fill
              priority
              sizes="(max-width: 1024px) 100vw, 637px"
              className="object-cover object-center"
            />
          </div>
        </div>

      </div>
    </section>
  );
}