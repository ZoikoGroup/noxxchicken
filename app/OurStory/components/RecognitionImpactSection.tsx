interface Award {
  title: React.ReactNode;
  subtitle: string;
}

const awards: Award[] = [
  {
    title: (
      <>
        &quot;Best New QSR Concept&quot;
      </>
    ),
    subtitle: 'Restaurant Business Magazine, 2023',
  },
  {
    title: (
      <>
        &quot;Community Impact Award&quot;
      </>
    ),
    subtitle: 'Local Business Excellence, 2024',
  },
  {
    title: (
      <>
        &quot;Sustainable Practices
        <br className="hidden sm:block" />
        Leader&quot;
      </>
    ),
    subtitle: 'Food Service Sustainability Awards, 2024',
  },
];

export default function RecognitionImpactSection() {
  return (
    <section className="w-full bg-[#F5F5F5] py-16 lg:py-20">
      <div className="mx-auto max-w-[1360px] px-4 sm:px-6 lg:px-10">
        {/* Section Heading */}
        <h2 className="text-center text-3xl font-semibold leading-10 text-[#333333]">
          Recognition &amp; Impact
        </h2>

        {/* Awards Cards Grid - Natural auto-heights with synchronized internal alignment */}
        <div className="mt-12 grid grid-cols-1 gap-8 md:grid-cols-3">
          {awards.map((award, index) => (
            <div
              key={index}
              className="flex flex-col items-center justify-center rounded-xl bg-white p-8 text-center shadow-[0px_4px_20px_0px_rgba(0,0,0,0.10)]"
            >
              <h3 className="text-center text-2xl font-bold leading-8 text-[#E31E24]">
                {award.title}
              </h3>
              <p className="mt-2 text-center text-base font-light leading-6 text-[#666666]">
                {award.subtitle}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}