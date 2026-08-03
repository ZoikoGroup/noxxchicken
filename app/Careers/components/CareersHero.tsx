// components/CareersHero.tsx
import Image from "next/image";
import Link from "next/link";

export default function CareersHero() {
  return (
    <section className="relative w-full bg-gradient-to-r from-[#E31E24] to-[#FF8C00] text-white overflow-hidden pt-12 pb-20 px-4 md:px-8">
      {/* Background Floating Image Cards Container */}
      <div className="max-w-[1440px] mx-auto relative h-64 mb-[19px] flex justify-center items-start gap-[81px]">
        {/* Left Floating Image Card (grp2.png) */}
        <div className="w-[490px] h-64 rounded-xl overflow-hidden bg-white/20 shadow-lg border border-white/20 relative shrink-0">
          <Image
            src="/grp2.png"
            alt="Kitchen team cooking"
            fill
            className="object-cover"
            priority
          />
        </div>

        {/* Right Floating Image Card (grp1.png) */}
        <div className="w-[491px] h-64 rounded-xl overflow-hidden shadow-lg border border-white/20 relative shrink-0">
          <Image
            src="/grp1.png"
            alt="Business meeting"
            fill
            className="object-cover"
            priority
          />
        </div>
      </div>

      {/* Hero Text & Buttons Content */}
      <div className="relative z-10 max-w-4xl mx-auto text-center flex flex-col items-center">
        {/* Main Heading */}
        <h1 className="text-3xl sm:text-4xl md:text-5xl font-bold font-sans leading-tight md:leading-[76.80px] tracking-tight">
          Build the Future of Flavor.
        </h1>

        {/* Subtitle */}
        <p className="mt-[10px] max-w-2xl text-lg font-normal opacity-90 leading-7               ">
          From kitchens to boardrooms, we&apos;re hiring the people who will grow Noxx Chicken
          <br />
          into a global movement.
        </p>

        {/* Action Buttons */}
        <div className="mt-8 flex flex-col sm:flex-row items-center justify-center gap-4 w-full sm:w-auto">
          {/* Primary Button */}
          <Link
            href="#open-roles"
            className="w-full sm:w-52 h-14 bg-white text-[#E31E24] font-semibold text-base rounded-md flex items-center justify-center transition-all hover:bg-gray-100 shadow-md"
          >
            Explore Open Roles
          </Link>

          {/* Secondary Button */}
          <Link
            href="#talent-network"
            className="w-full sm:w-60 h-14 bg-transparent border-2 border-white text-white font-semibold text-base rounded-md flex items-center justify-center transition-all hover:bg-white/10"
          >
            Join Our Talent Network
          </Link>
        </div>
      </div>
    </section>
  );
}