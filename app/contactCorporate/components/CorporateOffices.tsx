"use client";

import React from "react";

interface OfficeLocation {
  id: string;
  title: string;
  location: string;
  country: string;
  area: string;
  phone: string;
  description: React.ReactNode;
  buttonText: string;
  isHeadquarters?: boolean;
}

const offices: OfficeLocation[] = [
  {
    id: "usa",
    title: "USA Headquarters",
    location: "Sacramento, CA",
    country: "United States",
    area: "Sacramento Metropolitan Area",
    phone: "+1 (916) XXX-XXXX",
    description: (
      <>
        Primary point of contact for North American
        <br />
        operations, investor relations, and corporate
        <br />
        governance.
      </>
    ),
    buttonText: "Contact Sacramento",
    isHeadquarters: true,
  },
  {
    id: "uk",
    title: "UK & EU Hub",
    location: "London, UK",
    country: "United Kingdom",
    area: "Central London Area",
    phone: "+44 (20) XXXX XXXX",
    description: (
      <>
        European operations center managing UK
        <br />
        expansion, EU compliance, and regional
        <br />
        partnerships.
      </>
    ),
    buttonText: "Contact London",
  },
  {
    id: "asia",
    title: "Asia Hub",
    location: "Bangalore & Shenzhen",
    country: "India & China",
    area: "Innovation & Supply Chain Centers",
    phone: "+91 (80) XXXX XXXX",
    description: (
      <>
        Technology development, supply chain
        <br />
        optimization, and Asian market research operations.
      </>
    ),
    buttonText: "Contact Asia",
  },
  {
    id: "caribbean",
    title: "Caribbean Hub",
    location: "Kingston / Port of Spain",
    country: "Jamaica / Trinidad",
    area: "Caribbean Regional Office",
    phone: "+1 (876) XXX-XXXX",
    description: (
      <>
        Regional coordination for Caribbean markets,
        <br />
        cultural authenticity, and local sourcing initiatives.
      </>
    ),
    buttonText: "Contact Caribbean",
  },
];

export default function CorporateOffices() {
  return (
    <section className="w-full bg-[#FFF8F0] py-16 md:py-20 px-4 md:px-10                   ">
      <div className="max-w-[1360px] mx-auto flex flex-col items-center">
        
        {/* Section Header */}
        <div className="text-center max-w-2xl mb-12">
          <h2 className="text-[#333333] text-3xl md:text-4xl font-semibold leading-tight md:leading-10">
            Our Global Corporate Offices
          </h2>
          <p className="text-[#555555] text-lg font-normal leading-7 mt-3">
            Regional hubs connecting our worldwide operations and strategic partnerships
          </p>
        </div>

        {/* Office Cards Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 w-full max-w-[1040px] justify-center">
          {offices.map((office) => (
            <div
              key={office.id}
              className={`relative bg-white rounded-xl p-7 md:p-8 shadow-[0px_4px_20px_0px_rgba(0,0,0,0.10)] flex flex-col justify-between transition-transform duration-200 hover:-translate-y-1 ${
                office.isHeadquarters ? "border-t-[5px] border-[#E31E24]" : ""
              }`}
            >
              {/* Headquarters Badge */}
              {office.isHeadquarters && (
                <div className="absolute top-5 right-5 bg-[#E31E24] text-white text-xs font-semibold px-3 py-1.5 rounded-full">
                  Headquarters
                </div>
              )}

              {/* Card Main Info */}
              <div>
                <h3 className="text-[#E31E24] text-2xl font-bold leading-8 mb-1">
                  {office.title}
                </h3>
                <p className="text-[#E31E24] text-xl font-bold leading-8 mb-2">
                  {office.location}
                </p>
                
                <p className="text-[#555555] text-sm font-semibold uppercase tracking-wider mb-4">
                  {office.country}
                </p>

                <div className="space-y-1 mb-4">
                  <p className="text-[#555555] text-sm font-semibold leading-6">
                    {office.area}
                  </p>
                  <p className="text-[#E31E24] text-sm font-semibold leading-6">
                    {office.phone}
                  </p>
                </div>

                {/* Description - Italicized */}
                <div className="text-[#666666] text-sm font-normal italic leading-6 mb-8">
                  {office.description}
                </div>
              </div>

              {/* Contact Button */}
              <div>
                <button
                  type="button"
                  className="w-full sm:w-auto px-6 py-3 rounded-md border-2 border-[#E31E24] text-[#E31E24] text-base font-semibold transition-colors duration-150 hover:bg-[#E31E24] hover:text-white"
                >
                  {office.buttonText}
                </button>
              </div>
            </div>
          ))}
        </div>

      </div>
    </section>
  );
}