import React from "react";
import Image from "next/image";
import Link from "next/link";

const CELEBRATIONS = [
  "Black History Month",
  "Hispanic Heritage Month",
  "Pride Month",
  "Caribbean Cultural Festivals",
];

export default function GuestEngagementSection() {
  return (
    <section className="w-full bg-[#FFF8F0]">
      <div className="max-w-[1440px] mx-auto px-6 lg:px-10 pt-14 pb-16">
        <h2 className="text-[32px] font-semibold leading-10 text-[#333333] text-center">
          Guest Engagement
        </h2>
        <div className="mt-10 grid grid-cols-1 lg:grid-cols-2 gap-8 items-stretch">
          {/* Join Our Team */}
          <div className="flex flex-col items-center rounded-2xl border border-[#F0F0F0] bg-white px-8 py-8 text-center">
            <Image
              src="/bag.png"
              alt="Shopping bag icon"
              width={48}
              height={48}
              className="w-12 h-12 object-contain"
            />
            <h3 className="mt-12 text-2xl font-bold leading-8 text-[#E31E24]">
              Join Our Team
            </h3>
            <p className="mt-4 max-w-[460px] text-base font-light leading-6 text-[#666666]">
              Be part of a diverse, inclusive workplace where every
              <br />
              voice matters and growth opportunities are available to all.
            </p>
            <Link
              href="/Careers"
              className="mt-7 inline-flex h-11 px-6 items-center justify-center rounded-lg bg-[#E31E24] text-base font-semibold text-white hover:bg-[#c2181d] transition-colors"
            >
              View Career Opportunities
            </Link>
          </div>

          {/* Become a Diverse Supplier */}
          <div className="flex flex-col items-center rounded-2xl border border-[#F0F0F0] bg-white px-8 py-8 text-center">
            <Image
              src="/🤝 (2).png"
              alt="Handshake icon"
              width={48}
              height={48}
              className="w-12 h-12 object-contain"
            />
            <h3 className="mt-12 text-2xl font-bold leading-8 text-[#E31E24]">
              Become a Diverse Supplier
            </h3>
            <p className="mt-4 max-w-[460px] text-base font-light leading-6 text-[#666666]">
              Minority-owned, women-owned, and local businesses are
              <br />
              encouraged to join our Supplier Diversity Program.
            </p>
            <Link
              href="#"
              className="mt-7 inline-flex h-11 px-6 items-center justify-center rounded-lg outline outline-2 outline-offset-[-2px] outline-[#E31E24] text-base font-semibold text-[#E31E24] hover:bg-[#E31E24] hover:text-white transition-colors"
            >
              Supplier Application
            </Link>
          </div>
        </div>

        {/* Cultural Celebrations */}
        <div className="mt-8 w-full lg:w-[1000px] lg:h-60 mx-auto rounded-2xl bg-white shadow-[0px_4px_16px_0px_rgba(0,0,0,0.10)] px-8 pt-[38px] pb-9 text-center">
          <h3 className="text-2xl font-bold leading-8 text-[#E31E24]">
            Cultural Celebrations
          </h3>
          <p className="mt-3 text-base leading-6 text-[#666666]">
            Guest-facing campaigns celebrating cultural heritage months and
            festivals throughout the year.
          </p>
          <div className="mt-7 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
            {CELEBRATIONS.map((celebration) => (
              <span
                key={celebration}
                className="inline-flex h-14 items-center justify-center rounded-xl bg-[#FFF7F7] px-4 text-xs font-semibold leading-5 text-[#333333]"
              >
                {celebration}
              </span>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
