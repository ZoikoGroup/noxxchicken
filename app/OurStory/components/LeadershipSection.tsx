import Image from 'next/image';

interface Leader {
  name: string;
  role: string;
  quote: React.ReactNode;
  buttonText: string;
  imageSrc: string;
}

const leaders: Leader[] = [
  {
    name: 'Marcus Johnson',
    role: 'Founder & CEO',
    quote: (
      <>
        &quot;I wanted a fast-casual brand that honored heritage while
        <br className="hidden sm:block" />
        innovating flavors for a global audience. Growing up in a
        <br className="hidden sm:block" />
        vibrant, diverse community taught me that food is the
        <br className="hidden sm:block" />
        universal language of connection.&quot;
      </>
    ),
    buttonText: 'Ask Me Anything',
    imageSrc: '/p1.png',
  },
  {
    name: 'Elena Rodriguez',
    role: 'Head Chef & Flavor Innovator',
    quote: (
      <>
        &quot;Every dish we create starts with a story from our
        <br className="hidden sm:block" />
        community. We blend traditional techniques with bold,
        <br className="hidden sm:block" />
        modern flavors to create something uniquely Noxx.&quot;
      </>
    ),
    buttonText: 'Culinary Philosophy',
    imageSrc: '/p2.png',
  },
];

export default function LeadershipSection() {
  return (
    <section className="w-full bg-white py-16 lg:py-20">
      <div className="mx-auto max-w-[1360px] px-4 sm:px-6 lg:px-10">
        {/* Section Heading */}
        <h2 className="text-center text-3xl font-semibold leading-10 text-[#333333]">
          Meet Our Leadership
        </h2>

        {/* Leadership Cards Grid */}
        <div className="mt-12 grid grid-cols-1 gap-8 lg:grid-cols-2">
          {leaders.map((leader) => (
            <div
              key={leader.name}
              className="flex flex-col items-start rounded-xl bg-white p-6 shadow-[0px_4px_20px_0px_rgba(0,0,0,0.10)] sm:flex-row sm:p-[30px]"
            >
              {/* Leader Avatar with exact 3px border from Figma */}
              <div className="relative h-28 w-28 shrink-0 overflow-hidden rounded-full border-[3px] border-[#E31E24]">
                <Image
                  src={leader.imageSrc}
                  alt={leader.name}
                  fill
                  sizes="112px"
                  className="object-cover object-center"
                />
              </div>

              {/* Leader Details */}
              <div className="mt-6 flex flex-col items-start sm:ml-8 sm:mt-0">
                <h3 className="text-2xl font-bold leading-8 text-[#333333]">
                  {leader.name}
                </h3>
                
                <span className="mt-[11px] text-sm font-semibold uppercase leading-6 text-[#FF8C00]">
                  {leader.role}
                </span>

                <p className="mt-[13px] text-base font-normal leading-6 text-[#333333]">
                  {leader.quote}
                </p>

                {/* CTA Button */}
                <button
                  type="button"
                  className="mt-6 inline-flex h-12 items-center justify-center rounded-md border-2 border-[#E31E24] px-[26px] text-base font-semibold text-[#E31E24] transition hover:bg-[#E31E24] hover:text-white focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#E31E24]"
                >
                  {leader.buttonText}
                </button>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}