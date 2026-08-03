import React from 'react';

interface RegionalLead {
  region: string;
  location: string;
}

const regionalLeads: RegionalLead[] = [
  { region: 'USA HQ', location: 'Sacramento' },
  { region: 'UK/EU Hub', location: 'London' },
  { region: 'Caribbean Hub', location: 'Kingston / Regional Rep' },
];

export default function MediaContact() {
  return (
    <section className="w-full bg-white py-16 px-4 md:py-24">
      <div className="max-w-6xl mx-auto">
        
        {/* Main Section Heading */}
        <h2 className="text-center text-[#E31E24] text-3xl font-semibold font-sans mb-12 tracking-wide">
          Media Contact
        </h2>

        {/* Two-Column Grid Layout */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 items-start">
          
          {/* Left Card: Dedicated PR Email */}
          <div className="w-full bg-white rounded-xl p-8 flex flex-col items-center justify-center text-center shadow-[0px_5px_20px_0px_rgba(0,0,0,0.06)] border border-gray-100/50 min-h-[340px]">
            <span className="text-5xl text-[#E31E24] mb-4 select-none" role="img" aria-label="email">
              ✉️
            </span>
            <h3 className="text-zinc-800 text-2xl font-semibold font-sans mb-2">
              Dedicated PR Email
            </h3>
            <p className="text-zinc-600 text-base font-normal font-sans mb-6">
              press@noxxchicken.com
            </p>
            <a
              href="mailto:press@noxxchicken.com"
              className="w-36 h-12 flex items-center justify-center bg-[#E31E24] hover:bg-[#c2181d] text-white text-base font-medium font-sans rounded-md transition-all duration-200 shadow-sm hover:shadow-md"
            >
              Send Email
            </a>
          </div>

          {/* Right Card: Regional PR Leads */}
          <div className="w-full bg-white rounded-xl p-6 sm:p-8 flex flex-col shadow-[0px_5px_20px_0px_rgba(0,0,0,0.06)] border border-gray-100/50 min-h-[340px]">
            
            {/* CHANGED: Text alignment modified to "text-center w-full" to lock it in the middle */}
            <h3 className="text-[#E31E24] text-xl font-semibold font-sans mb-4 text-center w-full">
              Regional PR Leads
            </h3>
            
            <div className="divide-y divide-neutral-200 flex-1 flex flex-col justify-between">
              {regionalLeads.map((lead, index) => (
                <div
                  key={index}
                  className={`flex flex-col sm:flex-row sm:items-center justify-between py-4 gap-2 ${
                    index === 0 ? 'pt-2' : ''
                  } ${index === regionalLeads.length - 1 ? 'pb-2' : ''}`}
                >
                  {/* Lead Info */}
                  <div>
                    <h4 className="text-zinc-800 text-base font-semibold font-sans">
                      {lead.region}
                    </h4>
                    <p className="text-stone-500 text-sm font-normal font-sans">
                      {lead.location}
                    </p>
                  </div>
                  
                  {/* Action Link */}
                  <a
                    href="#interview-request"
                    className="text-[#E31E24] hover:text-[#c2181d] text-base font-semibold font-sans transition-colors duration-200 self-start sm:self-auto"
                  >
                    Request Interview
                  </a>
                </div>
              ))}
            </div>
          </div>

        </div>

      </div>
    </section>
  );
}