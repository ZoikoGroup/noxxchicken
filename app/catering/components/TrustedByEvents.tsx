import React from 'react';

export default function TrustedByEvents() {
  const stats = [
    {
      value: '10,200+',
      label: 'Guests served across the UK last month',
    },
    {
      value: '4.9/5',
      label: 'Average event rating from organizers',
    },
    {
      value: '98%',
      label: 'On-time delivery rate',
    },
  ];

  return (
    <section className="w-full bg-[#FFFFFF] py-[80px] px-4 md:px-8 font-['Inter',sans-serif]">
      <div className="max-w-[1360px] mx-auto space-y-12">
        {/* Section Heading */}
        <h2 className="text-zinc-800 text-3xl font-semibold leading-10 text-center">
          Trusted by Events Everywhere
        </h2>

        {/* Key Performance Indicators / Stats */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {stats.map((stat, index) => (
            <div
              key={index}
              className="bg-white rounded-xl p-8 shadow-[0px_4px_20px_0px_rgba(0,0,0,0.10)] border-t-4 border-[#E31E24] text-center flex flex-col justify-center items-center min-h-[144px]"
            >
              <div className="text-[#E31E24] text-4xl font-bold leading-[50.40px] mb-2">
                {stat.value}
              </div>
              <p className="text-stone-500 text-base font-normal leading-6">
                {stat.label}
              </p>
            </div>
          ))}
        </div>

        {/* Testimonials */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {/* Testimonial 1 */}
          <div className="bg-[#F8F8F8] rounded-xl p-8 border-l-4 border-[#FF8C00] flex flex-col justify-between min-h-[208px]">
            <p className="text-neutral-600 text-base font-normal italic leading-6 mb-6">
              &quot;Noxx Chicken catering made our company<br className="hidden sm:inline" />
              retreat unforgettable. The ginger fusion flavors<br className="hidden sm:inline" />
              were a hit with everyone!&quot;
            </p>
            <div className="flex items-center gap-4">
              <div className="w-12 h-12 shrink-0 bg-gradient-to-br from-[#E31E24] to-[#FF8C00] rounded-full flex items-center justify-center text-white text-base font-bold leading-6">
                SJ
              </div>
              <div>
                <h3 className="text-zinc-800 text-base font-bold leading-6">
                  Sarah Johnson
                </h3>
                <p className="text-stone-500 text-sm font-normal leading-6">
                  Event Manager, TechCorp
                </p>
              </div>
            </div>
          </div>

          {/* Testimonial 2 */}
          <div className="bg-[#F8F8F8] rounded-xl p-8 border-l-4 border-[#FF8C00] flex flex-col justify-between min-h-[208px]">
            <p className="text-neutral-600 text-base font-normal italic leading-6 mb-6">
              &quot;Perfect for our wedding reception. The staff<br className="hidden sm:inline" />
              handled everything professionally and the food<br className="hidden sm:inline" />
              was absolutely delicious.&quot;
            </p>
            <div className="flex items-center gap-4">
              <div className="w-12 h-12 shrink-0 bg-gradient-to-br from-[#E31E24] to-[#FF8C00] rounded-full flex items-center justify-center text-white text-base font-bold leading-6">
                MR
              </div>
              <div>
                <h3 className="text-zinc-800 text-base font-bold leading-6">
                  Michael &amp; Rachel
                </h3>
                <p className="text-stone-500 text-sm font-normal leading-6">
                  Wedding Couple
                </p>
              </div>
            </div>
          </div>

          {/* Testimonial 3 */}
          <div className="bg-[#F8F8F8] rounded-xl p-8 border-l-4 border-[#FF8C00] flex flex-col justify-between min-h-[208px]">
            <p className="text-neutral-600 text-base font-normal italic leading-6 mb-6">
              &quot;As a busy office manager, the AI configurator<br className="hidden sm:inline" />
              saved me so much time. Everything was perfect<br className="hidden sm:inline" />
              and on budget!&quot;
            </p>
            <div className="flex items-center gap-4">
              <div className="w-12 h-12 shrink-0 bg-gradient-to-br from-[#E31E24] to-[#FF8C00] rounded-full flex items-center justify-center text-white text-base font-bold leading-6">
                DL
              </div>
              <div>
                <h3 className="text-zinc-800 text-base font-bold leading-6">
                  David Lee
                </h3>
                <p className="text-stone-500 text-sm font-normal leading-6">
                  Office Manager, StartupHub
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}