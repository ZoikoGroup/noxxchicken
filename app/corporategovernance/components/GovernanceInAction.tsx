import React from "react";
import Image from "next/image";

export default function GovernanceInAction() {
  const governanceItems = [
    {
      icon: "/bag.png",
      alt: "Investors & Regulators",
      title: "Investors & Regulators",
      description: (
        <>
          Assurance that Noxx aligns with<br />
          Zoiko Group&apos;s governance<br />
          framework.
        </>
      ),
    },
    {
      icon: "/24.png",
      alt: "Franchisees",
      title: "Franchisees",
      description: (
        <>
          Governance embedded in<br />
          contracts, training, and compliance<br />
          requirements.
        </>
      ),
    },
    {
      icon: "/hug.png",
      alt: "Employees",
      title: "Employees",
      description: (
        <>
          Culture of ethics and accountability<br />
          reinforced through policies and<br />
          onboarding.
        </>
      ),
    },
    {
      icon: "/hand.png",
      alt: "Suppliers",
      title: "Suppliers",
      description: (
        <>
          Bound by Supplier Code of Conduct<br />
          and transparency requirements.
        </>
      ),
    },
  ];

  return (
    <section className="w-full max-w-[1360px] mx-auto px-4 py-12 flex flex-col items-center">
      {/* Section Title */}
      <h2 className="text-[#E31E24] text-3xl font-semibold font-['Inter'] leading-[51.20px] text-center mb-10">
        Governance in Action
      </h2>

      {/* Grid Container matching Figma layout */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 w-full">
        {governanceItems.map((item, index) => (
          <div
            key={index}
            className="w-full h-72 bg-[#FFF8F0] rounded-xl p-[30px] flex flex-col justify-start relative shadow-sm"
          >
            {/* Icon Image */}
            <div className="w-12 h-12 relative mb-4 flex items-center justify-start">
              <Image
                src={item.icon}
                alt={item.alt}
                width={48}
                height={48}
                className="object-contain"
              />
            </div>

            {/* Title */}
            <h3 className="text-[#E31E24] text-2xl font-bold font-['Inter'] leading-9 mb-2">
              {item.title}
            </h3>

            {/* Description with precise line breaks */}
            <div className="text-[#333333] text-base font-normal font-['Inter'] leading-6">
              {item.description}
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}