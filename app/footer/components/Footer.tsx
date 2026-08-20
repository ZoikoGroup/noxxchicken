import React from 'react';
import Image from 'next/image';
import Link from 'next/link';

const SOCIAL_ICONS = [
  { name: 'Facebook', src: '/Link (1).png', url: 'https://www.facebook.com' },
  { name: 'Instagram', src: '/Link (2).png', url: 'https://www.instagram.com' },
  { name: 'LinkedIn', src: '/Link (3).png', url: 'https://www.linkedin.com' },
  { name: 'YouTube', src: '/Link (4).png', url: 'https://www.youtube.com' },
  { name: 'Twitter', src: '/Link (5).png', url: 'https://x.com' },
] as const;

const GUEST_ESSENTIALS = [
  { name: 'Nutrition & Allergen Information', href: '/nutritionallergen' },
  { name: 'FAQs / Help Center', href: '/FAQhelpcenter' },
  { name: 'Gift Cards', href: '/gift-card' },
  { name: 'Download Our App', href: '/Downloadourapp' },
  { name: 'Delivery Partners', href: '/DeliveryPartners' },
  { name: 'NoxxRewards™', href: '/Noxxrewards' },
] as const;

const ABOUT_NOXX = [
  { name: 'Our Story', href: '/' },
  { name: 'Flavor Heritage', href: '/' },
  { name: 'Community Engagement', href: '/communityengagement' },
  { name: 'Awards & Recognitions', href: '/' },
  { name: 'Newsroom', href: '/newsroom' },
] as const;

const CAREERS = [
  { name: 'Careers / Join Us', href: '/Careers' },
  { name: 'Franchise Opportunities', href: '/FranchiseDisclosure' },
  { name: 'Partnerships', href: '/contactCorporate' },
] as const;

const RESPONSIBILITY = [
  { name: 'Animal Welfare Standards', href: '/supplychain' },
  { name: 'Supply Chain Transparency', href: '/supplychain' },
  { name: 'Sustainability', href: '/Sustainibility' },
  { name: 'Press & Media Kit', href: '/PressMedia' },
  { name: 'Food Safety Commitment', href: '/supplychain' },
  { name: 'Supplier Code of Conduct', href: '/supplychain' },
] as const;

const GLOBAL_PRESENCE = [
  { name: 'Contact Us', href: '/contactCorporate' },
  { name: 'Newsletter / Subscribe', href: '/contactCorporate' },
  { name: 'Zoiko Foods Corp.', href: '/contactCorporate' },
] as const;

const LEGAL_LINKS = [
  { name: 'Privacy Policy', href: '/privacypolicy' },
  { name: 'Terms of Service', href: '/termsandconditions' },
  { name: 'Accessibility', href: '/accessibilitystatement' },
  { name: 'Cookie Policy', href: '/privacypolicy' },
] as const;

export default function Footer() {
  return (
    <footer className="w-full bg-[#1C1C1C] text-white pt-16 pb-12 font-['Inter',_sans-serif]">
      <div className="max-w-[1440px] mx-auto px-6 lg:px-12">
        
        {/* 1. Top Section: 5 Navigation Columns */}
        <div className="grid grid-cols-1 md:grid-cols-3 lg:grid-cols-5 gap-10 lg:gap-8 pb-12">
          
          {/* Column 1: Guest Essentials */}
          <div>
            <h3 className="text-[#E31E24] text-lg font-semibold uppercase leading-7 tracking-wide mb-5">
              Guest Essentials
            </h3>
            
            {/* Primary Order Now Button */}
            <Link
              href="/ordernow"
              className="inline-flex items-center justify-center w-full max-w-[240px] h-14 bg-[#E31E24] hover:bg-[#c2181d] text-white font-normal text-base rounded-md shadow-[0px_3px_10px_0px_rgba(227,30,36,0.30)] outline outline-1 outline-amber-500/30 transition-all mb-6"
            >
              Order Now
            </Link>

            <ul className="space-y-3.5">
              {GUEST_ESSENTIALS.map((item) => (
                <li key={item.name}>
                  <Link href={item.href} className="text-white hover:text-[#CCCCCC] text-base leading-6 transition-colors">
                    {item.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Column 2: About Noxx Chicken */}
          <div>
            <h3 className="text-[#E31E24] text-lg font-semibold uppercase leading-7 tracking-wide mb-5">
              About Noxx Chicken
            </h3>
            <ul className="space-y-3.5 pt-1">
              {ABOUT_NOXX.map((item) => (
                <li key={item.name}>
                  <Link href={item.href} className="text-white hover:text-[#CCCCCC] text-base leading-6 transition-colors">
                    {item.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Column 3: Careers & Growth */}
          <div>
            <h3 className="text-[#E31E24] text-lg font-semibold uppercase leading-7 tracking-wide mb-5">
              Careers &amp; Growth
            </h3>
            <ul className="space-y-3.5 pt-1">
              {CAREERS.map((item) => (
                <li key={item.name}>
                  <Link href={item.href} className="text-white hover:text-[#CCCCCC] text-base leading-6 transition-colors">
                    {item.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Column 4: Responsibility */}
          <div>
            <h3 className="text-[#E31E24] text-lg font-semibold uppercase leading-7 tracking-wide mb-5">
              Responsibility
            </h3>
            <ul className="space-y-3.5 pt-1">
              {RESPONSIBILITY.map((item) => (
                <li key={item.name}>
                  <Link href={item.href} className="text-white hover:text-[#CCCCCC] text-base leading-6 transition-colors">
                    {item.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Column 5: Global Presence */}
          <div>
            <h3 className="text-[#E31E24] text-lg font-semibold uppercase leading-7 tracking-wide mb-5">
              Global Presence
            </h3>
            
            {/* Country Dropdown Box */}
            <div className="w-44 h-11 bg-[#333333] rounded-md outline outline-2 outline-offset-[-2px] outline-[#444444] flex items-center justify-between px-4 mb-6 cursor-pointer hover:border-neutral-500 transition-colors">
              <span className="text-white text-sm leading-4">USA</span>
              <svg className="w-3 h-3 text-white fill-current" viewBox="0 0 20 20">
                <path d="M5.293 7.293a1 1 0 011.414 0L10 10.586l3.293-3.293a1 1 0 111.414 1.414l-4 4a1 1 0 01-1.414 0l-4-4a1 1 0 010-1.414z" />
              </svg>
            </div>

            <ul className="space-y-3.5">
              {GLOBAL_PRESENCE.map((item) => (
                <li key={item.name}>
                  <Link href={item.href} className="text-white hover:text-[#CCCCCC] text-base leading-6 transition-colors">
                    {item.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

        </div>

        {/* 2. Middle Section: Follow Us & Social Media Icons */}
        <div className="flex flex-col items-center justify-center pt-6 pb-10">
          <h3 className="text-[#E31E24] text-lg font-semibold uppercase leading-7 tracking-wide mb-4">
            Follow Us
          </h3>
          <div className="flex items-center gap-4">
            {SOCIAL_ICONS.map((icon) => (
              <a
                key={icon.name}
                href={icon.url}
                target="_blank"
                rel="noopener noreferrer"
                className="hover:scale-105 transition-transform shrink-0"
                aria-label={icon.name}
              >
                <Image
                  src={icon.src}
                  alt={icon.name}
                  width={36}
                  height={36}
                  className="w-9 h-9 object-contain"
                />
              </a>
            ))}
          </div>
        </div>

        {/* 3. Bottom Legal Bar Section */}
        <div className="pt-8 border-t border-[#444444]/60 flex flex-col gap-6 text-stone-300 text-xs">
          
          {/* Main Controls & Links Row */}
          <div className="flex flex-col md:flex-row items-center justify-between gap-6">
            
            {/* Left: Language Selector */}
            <div className="flex items-center gap-2">
              <button type="button" className="w-11 h-8 bg-[#E31E24] text-white rounded-sm font-medium flex items-center justify-center">
                EN
              </button>
              <button type="button" className="w-11 h-8 border border-[#444444] text-stone-300 hover:text-white rounded-sm font-medium flex items-center justify-center transition-colors">
                ES
              </button>
              <button type="button" className="w-11 h-8 border border-[#444444] text-stone-300 hover:text-white rounded-sm font-medium flex items-center justify-center transition-colors">
                FR
              </button>
            </div>

            {/* Center: Legal Navigation Links */}
            <div className="flex flex-wrap items-center justify-center gap-6">
              {LEGAL_LINKS.map((link) => (
                <Link
                  key={link.name}
                  href={link.href}
                  className="text-stone-300 hover:text-white text-xs leading-5 transition-colors"
                >
                  {link.name}
                </Link>
              ))}
            </div>

            {/* Right: Compliance Certifications */}
            <div className="flex items-center gap-2">
              <span className="px-3 py-1.5 border border-[#555555] rounded-sm text-white font-semibold text-xs tracking-wider">
                FDA
              </span>
              <span className="px-3 py-1.5 border border-[#555555] rounded-sm text-white font-semibold text-xs tracking-wider">
                HACCP
              </span>
              <span className="px-3 py-1.5 border border-[#555555] rounded-sm text-white font-semibold text-xs tracking-wider">
                ISO
              </span>
            </div>

          </div>

          {/* Copyright Line - Placed directly below on the left */}
          <div className="pt-2 text-center md:text-left">
            <p className="text-stone-300 text-sm">
              © 2025 Noxx Chicken. All Rights Reserved.
            </p>
          </div>

        </div>

      </div>
    </footer>
  );
}