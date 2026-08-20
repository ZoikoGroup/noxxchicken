import React from "react";
import Image from "next/image";

const FRANCHISEE_STANDARDS = [
  "Uphold Noxx's D&I standards in recruitment",
  "Staff development and training requirements",
  "Inclusive guest service practices",
  "Community engagement expectations",
];

const SUPPLIER_CODE_ITEMS = [
  "Fair labor practices",
  <>Equal opportunity
    <br />
    employment</>,
  "Anti-discrimination policies",
];

export default function AccountabilitySection() {
  return (
    <section className="w-full bg-white">
      <div className="max-w-[1440px] mx-auto px-6 lg:px-10 pt-14 pb-16">
        <h2 className="text-[32px] font-semibold leading-10 text-[#333333] text-center">
          Franchise &amp; Partner Accountability
        </h2>
        <div className="mt-10 grid grid-cols-1 lg:grid-cols-2 gap-8 items-stretch">
          {/* Franchisee Standards */}
          <div className="flex flex-col items-center rounded-2xl bg-[#F9F9F9] px-8 py-8 text-center lg:w-[660px]">
            <Image
              src="/🏪 (2).png"
              alt="Storefront icon"
              width={48}
              height={48}
              className="w-12 h-12 object-contain"
            />
            <h3 className="mt-12 text-2xl font-bold leading-8 text-[#E31E24]">
              Franchisee Standards
            </h3>
            <ul className="mt-7 flex flex-col gap-5 text-left">
              {FRANCHISEE_STANDARDS.map((item) => (
                <li key={item} className="flex items-start gap-3">
                  <Image
                    src="/green.png"
                    alt="Green checkmark"
                    width={16}
                    height={16}
                    className="w-4 h-4 mt-1 object-contain"
                  />
                  <span className="text-sm font-extralight leading-6 text-[#666666]">
                    {item}
                  </span>
                </li>
              ))}
            </ul>
          </div>

          {/* Supplier Code of Conduct */}
          <div className="flex flex-col items-center rounded-2xl bg-[#F9F9F9] px-8 py-8 text-center lg:w-[660px]">
            <Image
              src="/note.png"
              alt="Note icon"
              width={48}
              height={48}
              className="w-12 h-12 object-contain"
            />
            <h3 className="mt-12 text-2xl font-bold leading-8 text-[#E31E24]">
              Supplier Code of Conduct
            </h3>
            <p className="mt-7 text-base leading-6 text-[#666666]">
              Suppliers contractually required to align with{" "}
              <span className="font-bold">
                Zoiko Foods&apos; Supplier Code of
                <br />
                Conduct
              </span>
              , including:
            </p>
            <div className="mt-6 flex flex-col sm:flex-row flex-wrap justify-center gap-3">
              {SUPPLIER_CODE_ITEMS.map((item, index) => (
                <span
                  key={index}
                  className="inline-flex h-14 px-5 items-center justify-center rounded-xl outline outline-1 outline-offset-[-1px] outline-[#E31E24] text-xs font-semibold leading-5 text-[#E31E24]"
                >
                  {item}
                </span>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
