import React from 'react';

export default function EthicsInAction() {
  return (
    <section className="w-full bg-white py-16 px-4 md:px-10">
      <div className="max-w-[1360px] mx-auto flex flex-col items-center">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mb-12">
          <h2 className="text-[#333333] text-3xl font-semibold font-sans leading-10 mb-3">
            Ethics in Action
          </h2>
          <p className="text-[#666666] text-lg font-normal font-sans leading-7">
            Our ethical principles guide every decision and interaction across our growing network
          </p>
        </div>

        {/* 2x2 Grid Layout */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 w-full max-w-[1280px]">
          
          {/* Card 1: Anti-Bribery & Anti-Corruption */}
          <div className="bg-white rounded-xl shadow-[0px_4px_20px_0px_rgba(0,0,0,0.10)] overflow-hidden flex flex-col min-h-[384px]">
            {/* Red/Orange Header */}
            <div className="bg-gradient-to-r from-[#E31E24] to-[#FF8C00] h-32 flex items-center justify-center p-6 text-center">
              <h3 className="text-white text-2xl font-bold font-sans leading-8">
                Anti-Bribery &amp; Anti-Corruption
              </h3>
            </div>

            {/* Card Content */}
            <div className="p-8 flex flex-col justify-between flex-1 gap-6">
              <p className="text-[#333333] text-base font-normal font-sans leading-6">
                We maintain zero tolerance for bribery and corruption in all forms, with full
                <br className="hidden sm:inline" /> compliance across international jurisdictions.
              </p>

              {/* Badges */}
              <div className="flex flex-wrap gap-3">
                <span className="bg-[#E31E24] text-white text-xs font-semibold font-sans leading-5 px-4 py-1.5 rounded-xl">
                  FCPA (USA)
                </span>
                <span className="bg-[#E31E24] text-white text-xs font-semibold font-sans leading-5 px-4 py-1.5 rounded-xl">
                  UK Bribery Act
                </span>
                <span className="bg-[#E31E24] text-white text-xs font-semibold font-sans leading-5 px-4 py-1.5 rounded-xl">
                  EU Directives
                </span>
              </div>

              {/* Alert Callout Box */}
              <div className="bg-[#FFF3E0] rounded-lg border-l-4 border-[#FF8C00] p-4 text-base font-sans leading-6">
                <span className="text-[#E31E24] font-bold">Zero-Tolerance Policy:</span>{' '}
                <span className="text-[#333333]">
                  Any violation results in immediate termination
                  <br className="hidden sm:inline" /> and legal action
                </span>
              </div>
            </div>
          </div>

          {/* Card 2: Fair Employment */}
          <div className="bg-white rounded-xl shadow-[0px_4px_20px_0px_rgba(0,0,0,0.10)] overflow-hidden flex flex-col min-h-[384px]">
            {/* Red/Orange Header */}
            <div className="bg-gradient-to-r from-[#E31E24] to-[#FF8C00] h-32 flex items-center justify-center p-6 text-center">
              <h3 className="text-white text-2xl font-bold font-sans leading-8">
                Fair Employment
              </h3>
            </div>

            {/* Card Content */}
            <div className="p-8 flex flex-col justify-between flex-1 gap-6">
              <p className="text-[#333333] text-base font-normal font-sans leading-6">
                We are committed to creating safe, inclusive workplaces where all team
                <br className="hidden sm:inline" /> members are treated with dignity and respect.
              </p>

              {/* Checkmark List */}
              <ul className="space-y-3">
                {[
                  'Equal opportunity for all candidates',
                  'Safe and healthy work environments',
                  'Zero tolerance for discrimination',
                  'Comprehensive staff training programs',
                ].map((item, index) => (
                  <li key={index} className="flex items-center gap-3">
                    <span className="text-[#E31E24] font-bold text-base leading-6">✓</span>
                    <span className="text-[#666666] text-base font-normal font-sans leading-6">
                      {item}
                    </span>
                  </li>
                ))}
              </ul>
            </div>
          </div>

          {/* Card 3: Responsible Sourcing */}
          <div className="bg-white rounded-xl shadow-[0px_4px_20px_0px_rgba(0,0,0,0.10)] overflow-hidden flex flex-col min-h-[455px]">
            {/* Red/Orange Header */}
            <div className="bg-gradient-to-r from-[#E31E24] to-[#FF8C00] h-32 flex items-center justify-center p-6 text-center">
              <h3 className="text-white text-2xl font-bold font-sans leading-8">
                Responsible Sourcing
              </h3>
            </div>

            {/* Card Content */}
            <div className="p-8 flex flex-col justify-between flex-1 gap-6">
              <p className="text-[#333333] text-base font-normal font-sans leading-6">
                Our supply chain partnerships are built on ethical foundations, ensuring no
                <br className="hidden sm:inline" /> exploitation and sustainable practices.
              </p>

              {/* Callout Boxes */}
              <div className="flex flex-col gap-4">
                <div className="bg-[#F8F8F8] rounded-md border-l-[3px] border-[#E31E24] p-4 text-base font-sans leading-6">
                  <span className="text-[#E31E24] font-bold">No Exploitative Labor:</span>{' '}
                  <span className="text-[#333333]">
                    All suppliers must demonstrate fair labor practices
                  </span>
                </div>
                <div className="bg-[#F8F8F8] rounded-md border-l-[3px] border-[#E31E24] p-4 text-base font-sans leading-6">
                  <span className="text-[#E31E24] font-bold">Supplier Agreements:</span>{' '}
                  <span className="text-[#333333]">
                    Contracts aligned with Zoiko Foods Corp. ethical standards
                  </span>
                </div>
              </div>
            </div>
          </div>

          {/* Card 4: Franchise Ethics */}
          <div className="bg-white rounded-xl shadow-[0px_4px_20px_0px_rgba(0,0,0,0.10)] overflow-hidden flex flex-col min-h-[455px]">
            {/* Red/Orange Header */}
            <div className="bg-gradient-to-r from-[#E31E24] to-[#FF8C00] h-32 flex items-center justify-center p-6 text-center">
              <h3 className="text-white text-2xl font-bold font-sans leading-8">
                Franchise Ethics
              </h3>
            </div>

            {/* Card Content */}
            <div className="p-8 flex flex-col justify-between flex-1 gap-6">
              <p className="text-[#333333] text-base font-normal font-sans leading-6">
                We believe in transparent, honest franchising relationships that set clear
                <br className="hidden sm:inline" /> expectations and provide genuine support.
              </p>

              {/* Callout Boxes */}
              <div className="flex flex-col gap-3">
                <div className="bg-[#F8F8F8] rounded-md border-l-[3px] border-[#E31E24] px-4 py-3 text-base font-sans leading-6">
                  <span className="text-[#E31E24] font-bold">Transparent Process:</span>{' '}
                  <span className="text-[#333333]">Clear application and selection criteria</span>
                </div>
                <div className="bg-[#F8F8F8] rounded-md border-l-[3px] border-[#E31E24] px-4 py-3 text-base font-sans leading-6">
                  <span className="text-[#E31E24] font-bold">No Hidden Fees:</span>{' '}
                  <span className="text-[#333333]">
                    All costs disclosed upfront in franchise agreements
                  </span>
                </div>
                <div className="bg-[#F8F8F8] rounded-md border-l-[3px] border-[#E31E24] px-4 py-3 text-base font-sans leading-6">
                  <span className="text-[#E31E24] font-bold">Ongoing Support:</span>{' '}
                  <span className="text-[#333333]">
                    Comprehensive training and business development
                  </span>
                </div>
              </div>
            </div>
          </div>

        </div>

      </div>
    </section>
  );
}