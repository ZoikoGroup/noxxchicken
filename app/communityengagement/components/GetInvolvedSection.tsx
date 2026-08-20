// components/GetInvolvedSection.tsx
import React from "react";

export default function GetInvolvedSection() {
  return (
    <section className="w-full bg-gradient-to-r from-[#E31E24] to-[#FF8C00] overflow-hidden">
      <div className="max-w-[1440px] mx-auto px-6 lg:px-10 py-16 flex flex-col items-center text-center">
        <h2 className="max-w-[535px] text-[32px] font-semibold leading-[41.6px] text-white">
          Get Involved with Your Community
        </h2>
        <p className="mt-5 max-w-[1159px] text-lg leading-[28.8px] text-white">
          Whether you have a project idea, want to volunteer, or simply want to
          learn more about our community programs, we&apos;re here to connect.
        </p>
        <a
          href="#"
          className="mt-8 inline-flex h-[47px] items-center justify-center rounded-lg border-2 border-white px-6 text-[15px] font-semibold leading-[18px] text-white hover:bg-white hover:text-[#E31E24] transition-colors"
        >
          Join Our Newsletter
        </a>
      </div>
    </section>
  );
}
