import React from "react";
import Image from "next/image";
import Link from "next/link";

export default function GetInvolved() {
  return (
    <section className="w-full bg-[#FFF8F0]">
      <div className="max-w-[1440px] mx-auto px-6 lg:px-10 pt-14 pb-20">
        <h2 className="text-center text-[#333333] text-3xl font-semibold leading-10">
          Get Involved
        </h2>

        <div className="mt-8 grid grid-cols-1 lg:grid-cols-3 gap-8 justify-items-center">
          {/* Franchisees */}
          <div className="w-full max-w-[432px] h-[421px] bg-white rounded-2xl outline outline-1 outline-offset-[-1px] outline-[#EFEFEF] flex flex-col items-center text-center px-6 py-8">
            <Image
              src="/24.png"
              alt="Franchisees"
              width={48}
              height={48}
              className="h-12 w-12 object-contain"
            />
            <h3 className="mt-7 text-[#E31E24] text-2xl font-bold leading-8">
              Franchisees
            </h3>
            <p className="mt-4 text-[#666666] text-base font-normal leading-6">
              Required to align with at least one Foundation
              <br />
              program annually across all Zoiko brands.
            </p>
            <div className="mt-6 flex flex-wrap items-center justify-center gap-2">
              <span className="inline-flex h-7 items-center justify-center rounded-xl bg-[#FF8C00] px-3 text-white text-xs font-semibold leading-5">
                Noxx Chicken
              </span>
              <span className="inline-flex h-7 items-center justify-center rounded-xl bg-[#FF8C00] px-3 text-white text-xs font-semibold leading-5">
                DriverX
              </span>
              <span className="inline-flex h-7 items-center justify-center rounded-xl bg-[#FF8C00] px-3 text-white text-xs font-semibold leading-5">
                Raíces
              </span>
            </div>
            <Link
              href="/Partnership"
              className="mt-8 inline-flex h-12 w-52 items-center justify-center rounded-lg outline outline-2 outline-offset-[-2px] outline-[#E31E24] text-[#E31E24] text-base font-semibold hover:bg-[#E31E24] hover:text-white transition-colors"
            >
              Partner Program Info
            </Link>
          </div>

          {/* Guests & Customers */}
          <div className="w-full max-w-[432px] h-[421px] bg-white rounded-2xl outline outline-1 outline-offset-[-1px] outline-[#EFEFEF] flex flex-col items-center text-center px-6 py-8">
            <Image
              src="/hug.png"
              alt="Guests and Customers"
              width={48}
              height={48}
              className="h-12 w-12 object-contain"
            />
            <h3 className="mt-7 text-[#E31E24] text-2xl font-bold leading-8">
              Guests &amp; Customers
            </h3>
            <p className="mt-4 text-[#666666] text-base font-normal leading-6">
              Multiple ways to support and engage with Foundation initiatives.
            </p>
            <div className="mt-6 w-full text-left flex flex-col gap-4">
              <p className="text-sm leading-6">
                <span className="text-[#E31E24] font-bold">Support:</span>{" "}
                <span className="text-[#666666] font-normal">
                  Donations &amp; awareness campaigns
                </span>
              </p>
              <p className="text-sm leading-6">
                <span className="text-[#E31E24] font-bold">Participate:</span>{" "}
                <span className="text-[#666666] font-normal">
                  Submit project ideas for grassroots involvement
                </span>
              </p>
            </div>
            <div className="mt-8 flex flex-wrap items-center justify-center gap-3">
              <Link
                href="/contactCorporate"
                className="inline-flex h-12 w-36 items-center justify-center rounded-lg bg-[#E31E24] text-white text-base font-semibold hover:bg-[#c2181d] transition-colors"
              >
                Donate Now
              </Link>
              <Link
                href="/communityengagement"
                className="inline-flex h-12 w-48 items-center justify-center rounded-lg outline outline-2 outline-offset-[-2px] outline-[#E31E24] text-[#E31E24] text-base font-semibold hover:bg-[#E31E24] hover:text-white transition-colors"
              >
                Submit Project Idea
              </Link>
            </div>
          </div>

          {/* NGOs & Partners */}
          <div className="w-full max-w-[432px] h-[421px] bg-white rounded-2xl outline outline-1 outline-offset-[-1px] outline-[#EFEFEF] flex flex-col items-center text-center px-6 py-8">
            <Image
              src="/hand.png"
              alt="NGOs and Partners"
              width={48}
              height={48}
              className="h-12 w-12 object-contain"
            />
            <h3 className="mt-7 text-[#E31E24] text-2xl font-bold leading-8">
              NGOs &amp; Partners
            </h3>
            <p className="mt-4 text-[#666666] text-base font-normal leading-6">
              Invitation to collaborate through transparent partnerships and
              joint initiatives.
            </p>
            <div className="mt-6 flex flex-wrap items-center justify-center gap-2">
              <span className="inline-flex h-7 items-center justify-center rounded-xl bg-[#28A745] px-3 text-white text-xs font-semibold leading-5">
                Implementation partners
              </span>
              <span className="inline-flex h-7 items-center justify-center rounded-xl bg-[#28A745] px-3 text-white text-xs font-semibold leading-5">
                Local NGOs
              </span>
              <span className="inline-flex h-7 items-center justify-center rounded-xl bg-[#28A745] px-3 text-white text-xs font-semibold leading-5">
                Educational institutions
              </span>
            </div>
            <Link
              href="/contactCorporate"
              className="mt-8 inline-flex h-12 w-60 items-center justify-center rounded-lg outline outline-2 outline-offset-[-2px] outline-[#E31E24] text-[#E31E24] text-base font-semibold hover:bg-[#E31E24] hover:text-white transition-colors"
            >
              Partnership Opportunities
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}
