// components/IdeaBanner.tsx
import React from "react";

export default function IdeaBanner() {
  return (
    <section className="w-full bg-[#E31E24] shadow-[0px_4px_20px_rgba(227,30,36,0.35)]">
      <div className="max-w-[1440px] mx-auto px-6 lg:px-10 h-[75px] flex items-center justify-between gap-6">
        <p className="text-white text-base font-semibold leading-[25.6px]">
          Have a community project idea?
        </p>
        <a
          href="#"
          className="inline-flex h-[43px] px-6 shrink-0 items-center justify-center bg-white rounded-lg text-[15px] font-semibold leading-[18px] text-[#E31E24] hover:bg-zinc-50 transition-colors"
        >
          Share Your Idea
        </a>
      </div>
    </section>
  );
}
