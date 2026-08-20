// components/Disclaimer.tsx
import React from 'react';

export default function Disclaimer() {
  return (
    <section className="w-full py-12 flex justify-center                                     ">
      <div className="w-[1360px] max-w-full px-4">
        <div className="w-full bg-[#FFF5F5] rounded-lg outline outline-2 outline-offset-[-2px] outline-[#E31E24] p-6 md:py-7 flex items-center justify-center">
          <div className="max-w-[755px] text-center">
            <span className="text-[#E31E24] text-sm font-bold                                      leading-5">Disclaimer:</span>
            <span className="text-[#333333] text-sm font-normal                                      leading-5">
              {' '}These Legal Notices apply to Noxx Chicken under Zoiko Foods Corp., part of Zoiko Group Inc. They
              <br />
              complement — but do not replace — statutory consumer rights and obligations in any jurisdiction.
            </span>
          </div>
        </div>
      </div>
    </section>
  );
}