import React from "react";
import Link from "next/link";

export default function HeroSection() {
  return (
    <section className="w-full bg-gradient-to-r from-[#E31E24] to-[#FF8C00] overflow-hidden">
      <div className="max-w-[1440px] mx-auto px-6 lg:px-10 py-16 lg:py-20 flex flex-col items-center text-center">
        <h1 className="max-w-[1100px] text-white text-4xl md:text-5xl font-bold leading-[1.2]">
          Diversity at the Table. Inclusion in Every Bite.
        </h1>
        <p className="mt-5 max-w-[900px] text-white text-lg md:text-xl font-light leading-7">
          Born from Caribbean and Afro-diaspora heritage, Noxx Chicken
          celebrates differences and
          <br />
          creates opportunities across every community we serve.
        </p>
        <div className="mt-10 flex flex-col sm:flex-row items-center gap-4">
          <Link
            href="/Careers"
            className="inline-flex h-11 px-6 items-center justify-center bg-white rounded-lg text-base font-semibold text-[#E31E24] hover:bg-zinc-50 transition-colors"
          >
            Join Our Team
          </Link>
          <Link
            href="#"
            className="inline-flex h-11 px-6 items-center justify-center bg-amber-500 rounded-lg text-base font-semibold text-white hover:bg-amber-600 transition-colors"
          >
            Become a Diverse Supplier
          </Link>
        </div>
      </div>
    </section>
  );
}
