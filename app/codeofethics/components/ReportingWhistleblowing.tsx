import React from 'react';
import Image from 'next/image';

export default function ReportingWhistleblowing() {
  return (
    <section className="w-full px-4 md:px-10 py-12">
      <div className="max-w-[1360px] mx-auto flex flex-col items-center">
        <h2 className="text-red-600 text-3xl font-semibold                            leading-[51.20px] text-center mb-10">
          Reporting &amp; Whistleblowing
        </h2>

        <div className="w-full max-w-[800px] flex flex-col gap-6">
          {/* Two cards side by side */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {/* Confidential Reporting */}
            <div className="bg-red-50 rounded-xl border-2 border-red-600 pt-[48px] pr-8 pb-8 pl-8 flex flex-col items-center text-center w-[385px] h-[240px]">
              <Image
                src="/E.png"
                alt="Confidential Reporting"
                width={32}
                height={32}
                className="w-8 h-8 object-contain mb-4"
              />
              <h3 className="text-zinc-800 text-2xl font-bold                            leading-9 mb-4">
                Confidential Reporting
              </h3>
              <a
                href="mailto:ethics@zoikofoods.com"
                className="text-red-600 text-base font-semibold                            leading-6 hover:underline"
              >
                ethics@zoikofoods.com
              </a>
            </div>

            {/* Integrated Channels */}
            <div className="bg-white rounded-xl border-2 border-amber-500 pt-[48px] pr-8 pb-8 pl-8 flex flex-col items-center text-center w-[385px] h-[240px]">
              <Image
                src="/link.png"
                alt="Integrated Channels"
                width={32}
                height={32}
                className="w-8 h-8 object-contain mb-4"
              />
              <h3 className="text-zinc-800 text-2xl font-bold                            leading-9 mb-4">
                Integrated Channels
              </h3>
              <p className="text-zinc-800 text-base font-normal                            leading-6">
                Anti-Bribery &amp; Anti-Tax Evasion channels
              </p>
            </div>
          </div>

          {/* Whistleblower Protection Banner */}
          <div className="w-[800px] h-[75px] bg-red-600 rounded-xl p-5 flex items-center justify-center">
            <p className="text-white text-lg font-normal                            leading-6">
              <span className="font-bold">Whistleblower Protection:</span>{' '}
              &quot;No retaliation will be tolerated.&quot;
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
