import React from "react";

export default function DisclaimerSection() {
  return (
    <section className="w-full bg-[#EE4717] border-t border-[#E5E5E5]">
      <div className="max-w-[1440px] mx-auto px-6 lg:px-10 pt-[29px] pb-[29px] flex justify-center">
        <p className="max-w-[1000px] text-center text-sm font-light leading-5 text-white">
          <span className="font-semibold">D&amp;I Statement Disclaimer:</span>{" "}
          <span>
            This Diversity &amp; Inclusion statement applies to Noxx Chicken
            under Zoiko Foods Corp., <br />
            part of Zoiko Group Inc. Initiatives are phased and scaled as
            operations expand, while remaining true to our heritage and global
            standards.
          </span>
        </p>
      </div>
    </section>
  );
}
