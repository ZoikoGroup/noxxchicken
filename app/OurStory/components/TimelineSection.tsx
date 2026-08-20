interface TimelineEvent {
  year: string;
  title: string;
  description: string;
}

const timelineEvents: TimelineEvent[] = [
  {
    year: '2015',
    title: 'The Beginning',
    description:
      'First stall in Kingston, inspiration from local street flavors and community gatherings.',
  },
  {
    year: '2017',
    title: 'Ginger Fusion Innovation',
    description:
      'Launch of our signature ginger-fusion recipe that would define our flavor identity.',
  },
  {
    year: '2019',
    title: 'Flagship Store Opening',
    description:
      'Our first permanent location opened its doors, bringing community and flavor together.',
  },
  {
    year: '2022',
    title: 'Global Expansion',
    description:
      'International milestones reached as we brought our flavors to communities worldwide.',
  },
];

export default function TimelineSection() {
  return (
    <section className="w-full bg-[#FFF8F0] py-16 lg:py-20">
      <div className="mx-auto max-w-[1440px] px-4 sm:px-6 lg:px-10">
        {/* Section Heading */}
        <h2 className="text-center text-3xl font-semibold leading-10 text-[#333333]">
          Our Journey Through Time
        </h2>

        {/* Timeline Container */}
        <div className="relative mx-auto mt-12 max-w-[800px]">
          {/* Vertical Line: Anchored strictly between center of 1st dot (top-83px) and center of last dot (bottom-93px) */}
          <div 
            aria-hidden="true" 
            className="absolute left-[29px] top-[83px] bottom-[93px] w-0.5 bg-[#E31E24]" 
          />

          {/* Timeline Items */}
          <div className="flex flex-col gap-[32px]">
            {timelineEvents.map((event) => (
              <div key={event.year} className="relative flex items-start">
                {/* Timeline Dot (Centered at top 83px relative to card) */}
                <div 
                  aria-hidden="true" 
                  className="absolute left-[19px] top-[73px] z-10 h-5 w-5 rounded-full border-4 border-white bg-[#E31E24] shadow-[0_0_0_4px_#E31E24]" 
                />

                {/* Timeline Card */}
                <div className="ml-[80px] w-full rounded-[10px] bg-white px-[25px] py-[27px] shadow-[0px_4px_15px_0px_rgba(0,0,0,0.10)]">
                  <h3 className="text-2xl font-bold leading-8 text-[#333333]">
                    {event.title}
                  </h3>
                  
                  {/* Gap between Title and Year: 19px */}
                  <div className="mt-[19px] text-sm font-semibold uppercase leading-6 text-[#FF8C00]">
                    {event.year}
                  </div>

                  {/* Gap between Year and Description: 14px */}
                  <p className="mt-[14px] text-base font-normal leading-6 text-[#333333]">
                    {event.description}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}