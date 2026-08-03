import React from 'react';
import Image from 'next/image';

interface Spotlight {
  id: string;
  name: string;
  imageSrc: string;
  quote: string;
  description: React.ReactNode;
}

const spotlightsData: Spotlight[] = [
  {
    id: 'maria',
    name: 'Maria (NYC)',
    imageSrc: '/k.png',
    quote: '"From cashier to manager in 3 years."',
    description: (
      <>
        Started part-time while in college, now manages our busiest Manhattan
        location with a team of 25.
      </>
    ),
  },
  {
    id: 'james',
    name: 'James (London)',
    imageSrc: '/k.png',
    quote: '"Graduate intern → Finance Analyst."',
    description: (
      <>
        Joined as a summer intern, now leads financial planning for our UK
        expansion.
      </>
    ),
  },
  {
    id: 'aisha',
    name: 'Aisha (Caribbean)',
    imageSrc: '/k.png',
    quote: '"Training franchise teams across islands."',
    description: (
      <>
        Regional trainer helping new franchise owners across the Caribbean
        succeed.
      </>
    ),
  },
];

export const EmployeeSpotlights: React.FC = () => {
  return (
    <section className="w-full bg-white py-16 px-4 sm:px-6 lg:px-8 flex flex-col items-center justify-center">
      <div className="max-w-[1280px] w-full mx-auto flex flex-col items-center">
        {/* Section Title */}
        <h2 className="text-center text-[#333333] text-2xl sm:text-3xl font-semibold                leading-10 mb-12">
          Employee Spotlights — Human &amp; Authentic
        </h2>

        {/* Spotlights Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 justify-items-center w-full">
          {spotlightsData.map((spotlight) => (
            <div
              key={spotlight.id}
              className="w-full max-w-[384px] bg-[#F9F9F9] rounded-2xl outline outline-1 outline-offset-[-1px] outline-[#F5F5F5] overflow-hidden flex flex-col shadow-sm transition-transform hover:-translate-y-1"
            >
              {/* Image Banner Container */}
              <div className="w-full h-48 relative bg-black/90">
                <Image
                  src={spotlight.imageSrc}
                  alt={spotlight.name}
                  fill
                  className="object-cover"
                />
              </div>

              {/* Text Body Content */}
              <div className="p-6 flex flex-col flex-1 justify-start">
                {/* Employee Name & Location */}
                <h3 className="text-[#E31E24] text-2xl font-bold                leading-8 mb-1">
                  {spotlight.name}
                </h3>

                {/* Highlight Quote */}
                <p className="text-[#333333] text-base font-semibold                leading-6 mb-2">
                  {spotlight.quote}
                </p>

                {/* Description */}
                <p className="text-[#666666] text-base font-normal                leading-6">
                  {spotlight.description}
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default EmployeeSpotlights;