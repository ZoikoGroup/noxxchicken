import React from 'react';

const LOCATIONS = [
  {
    id: 'usa',
    region: 'USA:',
    details: (
      <>
        <span className="whitespace-nowrap">UberEats, DoorDash, Apple</span>
        <br />
        <span className="whitespace-nowrap">Pay, Google Pay</span>
      </>
    ),
  },
  {
    id: 'uk-eu',
    region: 'UK/EU:',
    details: (
      <>
        <span className="whitespace-nowrap">Deliveroo, Just Eat,</span>
        <br />
        <span className="whitespace-nowrap">Apple Pay, Google Pay</span>
      </>
    ),
  },
  {
    id: 'caribbean',
    region: 'Caribbean:',
    details: (
      <>
        <span className="whitespace-nowrap">Local delivery</span>
        <br />
        <span className="whitespace-nowrap">partners, multiple payment</span>
        <br />
        <span className="whitespace-nowrap">options</span>
      </>
    ),
  },
];

export default function WorldwideAvailabilitySection() {
  return (
    <section className="w-full bg-[#FFFFFF] border-t border-[#F5F5F5] py-14 px-4 sm:px-8 font-['Inter'] flex justify-center">
      <div className="w-full max-w-[800px] mx-auto flex flex-col items-center text-center">
        
        {/* Title */}
        <h2 className="text-[#E31E24] text-2xl font-bold leading-8 font-['Inter'] mb-2">
          Available Worldwide
        </h2>

        {/* Subtitle Description */}
        <p className="text-[#666666] text-base font-normal leading-6 font-['Inter'] mb-8 max-w-[690px]">
          Noxx Chicken is expanding globally. Delivery partners and payment options may vary by location.
        </p>

        {/* Region Cards Container */}
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 sm:gap-6 w-full justify-items-center">
          {LOCATIONS.map((loc) => (
            <div
              key={loc.id}
              className="w-full max-w-[256px] min-h-[96px] bg-[#F9F9F9] rounded-lg p-4 flex items-start justify-start text-left shadow-2xs"
            >
              <p className="text-sm leading-6 font-['Inter']">
                <span className="text-[#E31E24] font-bold mr-1">{loc.region}</span>
                <span className="text-[#333333] font-normal">{loc.details}</span>
              </p>
            </div>
          ))}
        </div>

      </div>
    </section>
  );
}