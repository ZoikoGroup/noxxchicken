'use client';

import React from 'react';
import Image from 'next/image';

interface Certification {
  id: string;
  imageSrc: string;
  badgeLabel: string;
  badgeBgColor: string;
  title: string;
  description: React.ReactNode;
}

const CERTIFICATIONS: Certification[] = [
  {
    id: 'fda',
    imageSrc: '/o.png',
    badgeLabel: 'FDA',
    badgeBgColor: 'bg-[#FF6B35]', // FDA Orange
    title: 'FDA Approved',
    description: (
      <>
        US Food &amp; Drug
        <br />
        Administration standards
      </>
    ),
  },
  {
    id: 'fsa',
    imageSrc: '/gr.png', // Updated to gr.png
    badgeLabel: 'FSA',
    badgeBgColor: 'bg-[#004225]', // FSA Dark Green
    title: 'FSA Compliant',
    description: (
      <>
        UK Food Standards
        <br />
        Agency approved
      </>
    ),
  },
  {
    id: 'eu-fic',
    imageSrc: '/b.png',
    badgeLabel: 'EU FIC',
    badgeBgColor: 'bg-[#003399]', // EU Blue
    title: 'EU FIC',
    description: (
      <>
        European Food
        <br />
        Information to Consumers
      </>
    ),
  },
  {
    id: 'haccp',
    imageSrc: '/g.png', // Updated to g.png
    badgeLabel: 'HACCP',
    badgeBgColor: 'bg-[#228B22]', // HACCP Forest Green
    title: 'HACCP Certified',
    description: (
      <>
        Hazard Analysis Critical
        <br />
        Control Points
      </>
    ),
  },
  {
    id: 'iso22000',
    imageSrc: '/v.png',
    badgeLabel: 'ISO 22000',
    badgeBgColor: 'bg-[#800080]', // ISO Purple
    title: 'ISO 22000',
    description: (
      <>
        Food Safety Management
        <br />
        System
      </>
    ),
  },
  {
    id: 'caricom',
    imageSrc: '/lo.png',
    badgeLabel: 'CARICOM',
    badgeBgColor: 'bg-[#FF8C00]', // CARICOM Amber/Orange
    title: 'CARICOM',
    description: (
      <>
        Caribbean voluntary
        <br />
        compliance
      </>
    ),
  },
];

export default function CertificationsStandards() {
  return (
    <section className="w-full bg-white py-16 px-6 md:px-10 font-sans">
      <div className="max-w-[1360px] mx-auto space-y-10">
        
        {/* Section Heading */}
        <div className="text-center">
          <h2 className="text-[#E31E24] text-3xl font-semibold leading-[51.20px]">
            Certifications &amp; Standards
          </h2>
        </div>

        {/* Certifications Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-6 justify-items-center">
          {CERTIFICATIONS.map((item) => (
            <div
              key={item.id}
              className="w-52 h-52 bg-white rounded-xl shadow-[0px_5px_20px_0px_rgba(0,0,0,0.10)] p-6 flex flex-col items-center justify-between text-center transition-transform hover:-translate-y-1"
            >
              {/* Badge Container */}
              <div className="relative size-14 rounded-full flex items-center justify-center overflow-hidden shrink-0">
                <Image
                  src={item.imageSrc}
                  alt={item.badgeLabel}
                  width={56}
                  height={56}
                  className="object-cover size-full"
                  onError={(e) => {
                    e.currentTarget.style.display = 'none';
                  }}
                />
                {/* Fallback Badge Circle */}
                <div
                  className={`absolute inset-0 ${item.badgeBgColor} rounded-full flex items-center justify-center -z-10`}
                >
                  <span className="text-white text-xs font-bold leading-tight px-1">
                    {item.badgeLabel}
                  </span>
                </div>
              </div>

              {/* Title & Description Container */}
              <div className="space-y-1 my-auto">
                <h3 className="text-[#333333] text-base font-semibold leading-6">
                  {item.title}
                </h3>
                <p className="text-[#666666] text-xs font-normal leading-5">
                  {item.description}
                </p>
              </div>
            </div>
          ))}
        </div>

      </div>
    </section>
  );
}