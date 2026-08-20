"use client";

import React, { useEffect, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";

const NAV_LINKS = [
  { name: "Explore Our Menu", href: "/nutritionallergen" },
  { name: "Flavor Palettes", href: "/nutritionallergen" },
  { name: "Order Now", href: "/ordernow" },
  { name: "Find a Store", href: "/DeliveryPartners" },
  { name: "NoxxRewards™", href: "/Noxxrewards" },
  { name: "Catering", href: "/contactCorporate" },
  { name: "Join Us", href: "/Careers" },
  { name: "Our Story", href: "/" },
] as const;

export default function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false);
  const pathname = usePathname();

  // Close the mobile menu when the Escape key is pressed
  useEffect(() => {
    if (!menuOpen) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") setMenuOpen(false);
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [menuOpen]);

  const isActive = (href: string) =>
    href === "/" ? pathname === "/" : pathname.startsWith(href);

  const closeMenu = () => setMenuOpen(false);

  return (
    <header className="sticky top-0 z-50 w-full h-20 bg-white/95 backdrop-blur-[5px]">
      <div className="max-w-[1440px] h-full mx-auto px-4 sm:px-6 flex items-center justify-between">
        {/* Left Side: Logo & Primary Navigation */}
        <div className="flex items-center gap-2 lg:gap-4 xl:gap-6">
          {/* Logo */}
          <Link href="/" className="flex items-center shrink-0" onClick={closeMenu}>
            <Image
              src="/noxx.png"
              alt="Noxx Chicken Logo"
              width={176}
              height={64}
              className="h-14 w-auto object-contain"
              priority
            />
          </Link>

          {/* Navigation Links */}
          <nav className="hidden lg:flex items-center gap-3 xl:gap-5" aria-label="Primary">
            {NAV_LINKS.map((link) => (
              <Link
                key={link.name}
                href={link.href}
                className={`text-sm font-bold font-['Inter',_sans-serif] leading-6 whitespace-nowrap transition-colors ${
                  isActive(link.href)
                    ? "text-[#E31E24]"
                    : "text-[#333333] hover:text-[#E31E24]"
                }`}
              >
                {link.name}
              </Link>
            ))}
          </nav>
        </div>

        {/* Right Side: Action Icons */}
        <div className="flex items-center gap-2 shrink-0">
          {/* Language Switcher Badge */}
          <button
            type="button"
            className="hidden md:flex w-9 h-9 items-center justify-center bg-[#E31E24]/10 hover:bg-[#E31E24]/20 rounded-2xl transition-colors cursor-pointer"
            aria-label="Select Language"
          >
            <div className="relative w-6 h-6">
              <Image
                src="/red.png"
                alt="Language Flag"
                fill
                className="object-contain"
              />
            </div>
          </button>

          {/* Search Button */}
          <button
            type="button"
            className="hidden md:flex w-9 h-9 items-center justify-center hover:bg-zinc-100 rounded-2xl transition-colors cursor-pointer"
            aria-label="Search"
          >
            <div className="relative w-6 h-6">
              <Image
                src="/search.png"
                alt="Search"
                fill
                className="object-contain"
              />
            </div>
          </button>

          {/* Cart Button */}
          <button
            type="button"
            className="hidden md:flex w-9 h-9 items-center justify-center hover:bg-zinc-100 rounded-2xl transition-colors cursor-pointer"
            aria-label="Cart"
          >
            <div className="relative w-7 h-7">
              <Image
                src="/cart.png"
                alt="Cart"
                fill
                className="object-contain"
              />
            </div>
          </button>

          {/* User Account Button */}
          <button
            type="button"
            className="hidden md:flex w-9 h-9 items-center justify-center hover:bg-zinc-100 rounded-2xl transition-colors cursor-pointer"
            aria-label="User Account"
          >
            <div className="relative w-6 h-6">
              <Image
                src="/person.png"
                alt="Account"
                fill
                className="object-contain"
              />
            </div>
          </button>

          {/* Mobile Hamburger Toggle */}
          <button
            type="button"
            className="lg:hidden w-10 h-10 flex items-center justify-center hover:bg-zinc-100 rounded-xl transition-colors cursor-pointer"
            aria-label={menuOpen ? "Close Menu" : "Open Menu"}
            aria-expanded={menuOpen}
            aria-controls="mobile-menu"
            onClick={() => setMenuOpen((open) => !open)}
          >
            {menuOpen ? (
              <svg
                className="w-6 h-6 text-[#333333]"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth={2}
                strokeLinecap="round"
              >
                <path d="M6 6l12 12M18 6L6 18" />
              </svg>
            ) : (
              <svg
                className="w-6 h-6 text-[#333333]"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth={2}
                strokeLinecap="round"
              >
                <path d="M4 6h16M4 12h16M4 18h16" />
              </svg>
            )}
          </button>
        </div>
      </div>

      {/* Mobile Menu Panel */}
      {menuOpen && (
        <nav
          id="mobile-menu"
          className="lg:hidden bg-white border-t border-gray-100 shadow-lg"
          aria-label="Mobile"
        >
          <div className="max-w-[1440px] mx-auto px-4 sm:px-6 py-4 flex flex-col">
            {NAV_LINKS.map((link) => (
              <Link
                key={link.name}
                href={link.href}
                onClick={closeMenu}
                className={`py-3 text-base font-bold font-['Inter',_sans-serif] border-b border-gray-50 transition-colors ${
                  isActive(link.href)
                    ? "text-[#E31E24]"
                    : "text-[#333333] hover:text-[#E31E24]"
                }`}
              >
                {link.name}
              </Link>
            ))}
            {/* Mobile-only action buttons */}
            <div className="flex items-center gap-3 pt-4">
              <Link
                href="/ordernow"
                onClick={closeMenu}
                className="flex-1 h-11 bg-[#E31E24] hover:bg-[#c2181d] text-white text-sm font-bold rounded-md transition-colors cursor-pointer flex items-center justify-center"
              >
                Order Now
              </Link>
              <button
                type="button"
                className="w-11 h-11 flex items-center justify-center bg-[#E31E24]/10 hover:bg-[#E31E24]/20 rounded-md transition-colors cursor-pointer"
                aria-label="Select Language"
              >
                <div className="relative w-6 h-6">
                  <Image
                    src="/red.png"
                    alt="Language Flag"
                    fill
                    className="object-contain"
                  />
                </div>
              </button>
            </div>
          </div>
        </nav>
      )}
    </header>
  );
}
