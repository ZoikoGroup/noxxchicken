import Image from 'next/image';

export default function CateringHero() {
  return (
    <section className="relative w-full bg-gradient-to-r from-[#E31E24] to-[#FF8C00] overflow-hidden">
      {/* Background Radial Glow Effect */}
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_20%_80%,rgba(255,255,255,0.15)_0%,rgba(255,255,255,0)_50%)] pointer-events-none" />

      {/* Inner Container: Changed justify-between to justify-start and reduced gap to gap-4/lg:gap-6 */}
      <div className="relative z-10 max-w-[1440px] mx-auto min-h-[480px] px-6 sm:px-12 lg:px-20 py-10 lg:py-12 flex flex-col lg:flex-row items-center justify-start gap-4 lg:gap-6">
        
        {/* Left Content Container */}
        <div className="w-full lg:max-w-[610px] text-white space-y-6">
          <h1 className="text-4xl lg:text-[48px] font-bold font-sans leading-tight lg:leading-[57.6px]">
            Bring the Flavor.<br />
            Anywhere. Anytime.
          </h1>

          {/* Body Text */}
          <p className="text-base lg:text-[18px] font-extralight text-white/85 leading-relaxed lg:leading-8">
            Jordan, planning an office lunch? Our Catering Bundles serve 20 in<br />
            under 45 minutes. Transform any gathering into a memorable feast with<br />
            our signature ginger fusion flavors.
          </p>

          {/* Action Buttons */}
          <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-4 pt-2">
            <button className="h-11 px-6 bg-white text-[#E31E24] text-base font-semibold rounded-md hover:bg-gray-100 transition-colors shadow-sm flex items-center justify-center">
              Build Your Catering Order
            </button>
            
            <button className="h-11 px-6 bg-[#FF8C00] text-white text-base font-semibold rounded-md hover:bg-[#e07b00] transition-colors shadow-sm flex items-center justify-center">
              Get a Custom Quote
            </button>
          </div>
        </div>

        {/* Right Image Container */}
        <div className="w-full lg:w-[637px] h-[300px] sm:h-[384px] rounded-xl overflow-hidden flex-shrink-0 shadow-2xl relative">
          <Image
            src="/food.png"
            alt="Catering food menu"
            fill
            className="object-cover object-center"
            priority
          />
        </div>

      </div>
    </section>
  );
}