import React from "react";
import Link from "next/link";
import Image from "next/image";

export default function PromoBar() {
  return (
    <div className="w-full bg-black text-white h-10 flex items-center justify-center">
      <div className="max-w-[1440px] mx-auto px-4 flex items-center justify-center text-center">
        <div className="flex items-center gap-2">
          <Image
            src="/celeb.png"
            alt="Celebration Icon"
            width={18}
            height={18}
            className="h-4 w-4 object-contain shrink-0"
          />
          <p className="justify-center text-white text-base font-normal font-['Poppins'] leading-4 truncate">
            Happy International Women&apos;s Day — Honouring Women With Flavor &amp;
            Fire |{" "}
            <Link
              href="/nutritionallergen"
              className="hover:text-amber-400 transition-colors"
            >
              Explore the Menu
            </Link>
          </p>
        </div>
      </div>
    </div>
  );
}
