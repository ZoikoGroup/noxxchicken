import React from 'react';
import Link from 'next/link';
import Image from 'next/image';

const navLinks = [
  { label: 'Explore Our Menu', href: '#' },
  { label: 'Flavor Palettes', href: '#' },
  { label: 'Order Now', href: '#' },
  { label: 'Find a Store', href: '#' },
  { label: 'NoxxRewards™', href: '#' },
  { label: 'Catering', href: '#' },
  { label: 'Join Us', href: '#' },
  { label: 'Our Story', href: '#' },
];

export default function Header() {
  return (
    <header className="w-full font-sans sticky top-0 z-50">
      {/* Main Navbar */}
      <div className="w-full h-16 lg:h-20 bg-white border-b border-gray-100 px-4 lg:px-8">
        <div className="max-w-[1440px] mx-auto h-full flex items-center justify-between">
          
          {/* Logo Section */}
          <Link href="/" className="flex items-center shrink-0">
            <Image
              src="/noxx.png"
              alt="Noxx Logo"
              width={140}
              height={48}
              priority
              className="h-10 lg:h-12 w-auto object-contain"
            />
          </Link>

          {/* Nav Links */}
          <nav className="hidden lg:flex items-center justify-center gap-4 xl:gap-6 mx-auto">
            {navLinks.map((link) => (
              <Link
                key={link.label}
                href={link.href}
                className="text-zinc-900 hover:text-[#E31E24] text-[13px] font-bold tracking-tight transition-colors whitespace-nowrap"
              >
                {link.label}
              </Link>
            ))}
          </nav>

          {/* Right Controls */}
          <div className="flex items-center gap-3.5 shrink-0">
            <button aria-label="Language Selector" className="p-1 hover:opacity-80 transition-opacity">
              <Image
                src="/enn.png"
                alt="Language Selector"
                width={20}
                height={16}
                className="h-4 w-auto object-contain"
              />
            </button>

            <button aria-label="Search" className="p-1 hover:opacity-75 transition-opacity">
              <Image
                src="/search.png"
                alt="Search"
                width={18}
                height={18}
                className="h-4 w-4 object-contain"
              />
            </button>
            
            <button aria-label="Cart" className="p-1 hover:opacity-75 transition-opacity">
              <Image
                src="/cart.png"
                alt="Cart"
                width={18}
                height={18}
                className="h-4 w-4 object-contain"
              />
            </button>

            <button aria-label="Account" className="p-1 hover:opacity-75 transition-opacity">
              <Image
                src="/contact.png"
                alt="Account"
                width={18}
                height={18}
                className="h-4 w-4 object-contain"
              />
            </button>
          </div>

        </div>
      </div>

      {/* Black Ticker Bar */}
      <div className="w-full bg-black text-white h-10 flex items-center justify-center">
        <div className="max-w-[1440px] mx-auto px-4 flex items-center justify-center text-center">
          <div className="flex items-center gap-2 text-xs sm:text-[13px] font-medium">
            <Image
              src="/celeb.png"
              alt="Celebration Icon"
              width={18}
              height={18}
              className="h-4 w-4 object-contain shrink-0"
            />
            <p className="truncate">
              Happy International Women’s Day — Honouring Women With Flavor & Fire |{' '}
              <Link href="#" className="underline font-bold hover:text-amber-400 transition-colors">
                Explore the Menu
              </Link>
            </p>
          </div>
        </div>
      </div>
    </header>
  );
}