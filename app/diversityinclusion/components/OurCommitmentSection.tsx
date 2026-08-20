import React from "react";
import Image from "next/image";

const VALUES = [
  {
    icon: "/🤝 (2).png",
    alt: "Handshake icon",
    label: "Respect",
  },
  {
    icon: "/hug.png",
    alt: "People hugging icon",
    label: "Representation",
  },
  {
    icon: "/weight.png",
    alt: "Balance scale icon",
    label: "Equal Opportunity",
  },
  {
    icon: "/🏠 (1).png",
    alt: "House icon",
    label: "Belonging",
  },
  {
    icon: "/🎭.png",
    alt: "Theater masks icon",
    label: "Cultural Pride",
  },
] as const;

export default function OurCommitmentSection() {
  return (
    <section className="w-full bg-[#FFF8F0]">
      <div className="max-w-[1440px] mx-auto px-6 lg:px-10 pt-12 pb-0 flex flex-col items-center">
        <h2 className="text-[32px] font-semibold leading-10 text-[#333333] text-center">
          Our Commitment
        </h2>
        <p className="mt-3 text-lg font-light leading-7 text-[#666666] text-center">
          Anchored in Zoiko Group&apos;s{" "}
          <span className="font-semibold">Global Inclusion Charter</span>
        </p>

        <h3 className="mt-12 text-2xl font-bold leading-8 text-[#E31E24]">
          Five Guiding Values
        </h3>
        <div className="mt-8 w-full grid grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-6 justify-items-center">
          {VALUES.map((value) => (
            <div
              key={value.label}
              className="flex flex-col items-center text-center gap-2"
            >
              <Image
                src={value.icon}
                alt={value.alt}
                width={36}
                height={36}
                className="w-9 h-9 object-contain"
              />
              <span className="text-lg font-semibold leading-5 text-[#333333]">
                {value.label}
              </span>
            </div>
          ))}
        </div>
      </div>

      <div className="mt-20 w-full bg-white shadow-[0px_4px_16px_0px_rgba(0,0,0,0.10)]">
        <div className="max-w-[1440px] mx-auto px-6 lg:px-10 py-6 flex justify-center">
          <p className="text-center text-2xl font-semibold italic leading-8 text-[#E31E24]">
            &ldquo;Inclusion isn&apos;t an initiative. It&apos;s who we are.&rdquo;
          </p>
        </div>
      </div>
    </section>
  );
}
