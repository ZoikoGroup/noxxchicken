import React from "react";
import Link from "next/link";

export default function FoundationHero() {
  return (
    <section className="w-full bg-linear-67 from-[#E31E24]/90 to-[#FF8C00]/80 overflow-hidden">
      <div className="max-w-[1440px] mx-auto px-6 lg:px-10 pt-20 pb-24 flex flex-col items-center text-center">
        <h1 className="max-w-[896px] text-white text-4xl md:text-5xl font-bold leading-[54px] md:leading-[57.60px]">
          Zoiko Foundation-Empowering
          <br />
          Communities, Globally
        </h1>
        <p
          className="mt-6 max-w-[771px] text-white text-lg md:text-xl leading-6"
          style={{ fontFamily: "var(--font-geist-sans)", fontWeight: 300 }}
        >
          The Zoiko Foundation unites our group-wide commitment to fight
          hunger,<br />
          empower youth, and protect our planet — across every market we
          serve.
        </p>
        <Link
          href="/contactCorporate"
          className="mt-10 inline-flex h-11 w-56 items-center justify-center rounded-lg bg-white text-base font-semibold text-[#E31E24] hover:bg-zinc-50 transition-colors"
        >
          Support the Foundation
        </Link>
      </div>
    </section>
  );
}
