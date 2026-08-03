import React from 'react';

export default function NewsroomHero() {
  return (
    <section className="w-full bg-gradient-to-r from-red-600 to-amber-500 overflow-hidden relative py-16 flex flex-col items-center justify-center">
      {/* Background layer overlay */}
      <div className="absolute inset-0 bg-gradient-to-tl from-red-600/10 to-amber-500/10 pointer-events-none" />

      {/* Content wrapper */}
      <div className="relative z-10 flex flex-col items-center text-center px-4">
        {/* Heading Layer from Figma */}
        <div className="justify-center text-white text-5xl font-bold                    leading-[57.60px] mb-4">
          The Latest from Noxx Chicken
        </div>
        
        {/* Subtitle Description Layer from Figma */}
        <div className="max-w-[568.58px] opacity-90 text-center justify-center text-white text-lg font-normal                    leading-8">
          Our newsroom brings together stories, announcements, and media
          <br />
          highlights from across the USA, UK, Caribbean, and Europe.
        </div>
      </div>
    </section>
  );
}