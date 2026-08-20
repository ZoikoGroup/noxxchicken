import React from "react";
import Link from "next/link";

export default function DonateBanner() {
  return (
    <section className="w-full bg-[#E31E24] shadow-[0px_-4px_12px_0px_rgba(0,0,0,0.10)]">
      <div className="max-w-[1440px] mx-auto px-6 lg:px-10 py-5 flex flex-col lg:flex-row items-center justify-between gap-4">
        <p className="text-white text-base font-medium leading-6">
          Join us in empowering communities worldwide
        </p>
        <div className="flex items-center gap-2">
          <Link
            href="/contactCorporate"
            className="inline-flex h-10 w-48 items-center justify-center rounded-lg bg-white text-[#E31E24] text-sm font-semibold hover:bg-zinc-50 transition-colors"
          >
            Donate to Foundation
          </Link>
          <Link
            href="/communityengagement"
            className="inline-flex h-10 w-36 items-center justify-center rounded-lg outline outline-2 outline-offset-[-2px] outline-white text-white text-sm font-semibold hover:bg-white/10 transition-colors"
          >
            Submit Project
          </Link>
        </div>
      </div>
    </section>
  );
}
