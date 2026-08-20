import React from 'react';
import Image from 'next/image';

interface PartnershipCard {
  id: string;
  icon: string;
  title: React.ReactNode;
  badge: string;
  badgeColor: string;
  features: string[];
  statNumber: string;
  statLabel: string;
}

const partnerships: PartnershipCard[] = [
  {
    id: 'food-banks',
    icon: '/24.png',
    title: (
      <>
        Local Food Banks &<br />Shelters
      </>
    ),
    badge: 'Active in U.S. and UK pilot regions',
    badgeColor: 'bg-[#28A745]',
    features: [
      'Daily surplus food donations',
      'Emergency meal distribution',
      'Volunteer coordination',
    ],
    statNumber: '15,000+',
    statLabel: 'Meals donated',
  },
  {
    id: 'youth-programs',
    icon: '/hug.png',
    title: 'Youth Programs',
    badge: 'Caribbean diaspora groups in London and New York',
    badgeColor: 'bg-[#28A745]',
    features: [
      'Mentorship programs',
      'Skills training workshops',
      'Educational scholarships',
    ],
    statNumber: '250+',
    statLabel: 'Youth reached',
  },
  {
    id: 'cultural-arts',
    icon: '/party.png',
    title: (
      <>
        Cultural & Arts<br />Foundations
      </>
    ),
    badge: 'Afro-Caribbean festivals sponsorship',
    badgeColor: 'bg-[#28A745]',
    features: [
      'Festival food sponsorship',
      'Cultural event support',
      'Arts program funding',
    ],
    statNumber: '12',
    statLabel: 'Events supported',
  },
  {
    id: 'sustainability',
    icon: '/recycle.png',
    title: 'Sustainability NGOs',
    badge: 'Pilot projects on eco-friendly packaging',
    badgeColor: 'bg-[#FF8C00]',
    features: [
      'Eco-packaging development',
      'Waste reduction programs',
      'Environmental education',
    ],
    statNumber: '3',
    statLabel: 'Pilot programs',
  },
];

export default function FeaturedPartnerships() {
  return (
    <section className="w-full bg-[#FFFFFF] py-16 px-4 sm:px-6 lg:px-10 font-sans">
      <div className="max-w-[1440px] mx-auto">
        {/* Header Section */}
        <div className="text-center max-w-3xl mx-auto mb-12">
          <h2 className="text-[#333333] text-3xl sm:text-4xl font-semibold leading-tight tracking-tight">
            Featured Early Partnerships
          </h2>
          <p className="text-[#666666] text-base font-normal mt-3 leading-relaxed">
            Building realistic, impactful relationships that create a foundation for meaningful change.
          </p>
        </div>

        {/* Cards Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 items-stretch">
          {partnerships.map((item) => (
            <div
              key={item.id}
              className="bg-[#FFF8F0] rounded-2xl p-6 flex flex-col justify-between items-center text-center border border-[#FFF8F0] transition-shadow duration-200 hover:shadow-md"
            >
              <div className="w-full flex flex-col items-center">
                {/* Header Icon */}
                <div className="w-16 h-16 relative flex items-center justify-center mb-4">
                  <Image
                    src={item.icon}
                    alt=""
                    width={56}
                    height={56}
                    className="object-contain"
                  />
                </div>

                {/* Card Title */}
                <h3 className="text-[#E31E24] text-xl font-bold leading-snug h-14 flex items-center justify-center">
                  {item.title}
                </h3>

                {/* Badge Tag */}
                <div
                  className={`w-full ${item.badgeColor} text-[#FFFFFF] text-xs font-semibold rounded-2xl py-2 px-3 my-4 min-h-[44px] flex items-center justify-center leading-snug`}
                >
                  {item.badge}
                </div>

                {/* Features Checklist with green.png */}
                <ul className="w-full space-y-3 my-2 text-left">
                  {item.features.map((feature, idx) => (
                    <li key={idx} className="flex items-center gap-2.5">
                      <Image
                        src="/green.png"
                        alt="check"
                        width={16}
                        height={16}
                        className="object-contain flex-shrink-0"
                      />
                      <span className="text-[#666666] text-sm leading-6">
                        {feature}
                      </span>
                    </li>
                  ))}
                </ul>
              </div>

              {/* Stat Footer */}
              <div className="w-full pt-4 mt-6 border-t border-[#E5E5E5] text-center">
                <div className="text-[#E31E24] text-2xl font-bold leading-tight">
                  {item.statNumber}
                </div>
                <div className="text-[#666666] text-xs font-semibold mt-1">
                  {item.statLabel}
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}