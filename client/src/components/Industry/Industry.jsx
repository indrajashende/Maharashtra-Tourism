const services = [
  {
    icon: (
      <svg className="w-6 h-6 stroke-[2]" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
      </svg>
    ),
    title: "Tourism Policy 2024",
  },
  {
    icon: (
      <svg className="w-6 h-6 stroke-[2]" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" d="M13 16h-1v-4h-1m1-4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
      </svg>
    ),
    title: "RTI Services & Information",
  },
  {
    icon: (
      <svg className="w-6 h-6 stroke-[2]" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" d="M13 7h8m0 0v8m0-8l-8 8-4-4-6 6" />
      </svg>
    ),
    title: "Incentives & Investments",
  },
  {
    icon: (
      <svg className="w-6 h-6 stroke-[2]" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
      </svg>
    ),
    title: "Tenders, Circulars – RTI",
  },
];

function Industry() {
  return (
    <section className="w-full bg-[#fff8f1] py-5 sm:py-6 md:py-8 font-['Poppins',sans-serif]">
      {/* Container - Matching Page Alignment */}
      <div className="w-full px-4 sm:px-8 md:px-12 lg:px-16">
        
        {/* Header Row */}
        <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 mb-4 sm:mb-5">
          <div>
            <h2 className="m-0 text-base sm:text-[17px] font-bold text-[#222]">
              TOURISM INDUSTRY <span className="font-semibold">– POLICIES, SCHEMES & SERVICES</span>
            </h2>

            <p className="m-0 mt-1 text-xs text-[#555] font-medium">
              For hoteliers, operators, investors and travel partners.
              Tourism can grow with travel entirely.
            </p>
          </div>

          <button className="shrink-0 px-[18px] py-[10px] bg-transparent border border-[#f97316] text-[#f97316] hover:bg-[#f97316] hover:text-white text-xs sm:text-[13px] font-semibold rounded-lg flex items-center gap-3 transition-all duration-250 cursor-pointer self-start sm:self-auto">
            Go to Industry panel
            <span className="text-xl leading-none">→</span>
          </button>
        </div>

        {/* Services Grid (4 Columns Desktop, 2 Tablet, 1 Mobile) */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
          {services.map((service, index) => (
            <button
              key={index}
              className="min-h-[72px] bg-white rounded-xl px-5 sm:px-[26px] py-[14px] flex items-center gap-5 border-0 shadow-[0_3px_12px_rgba(0,0,0,0.04)] hover:shadow-[0_8px_20px_rgba(0,0,0,0.09)] hover:-translate-y-[3px] transition-all duration-250 cursor-pointer text-left w-full group"
            >
              {/* Icon Container with Orange Border */}
              <div className="w-[42px] h-[42px] shrink-0 border-2 border-[#f97316] rounded-lg text-[#f97316] group-hover:bg-[#f97316] group-hover:text-white flex items-center justify-center transition-colors duration-250">
                {service.icon}
              </div>

              {/* Card Title */}
              <h3 className="m-0 text-sm sm:text-base font-bold text-[#222] group-hover:text-[#f97316] transition-colors duration-250 leading-snug">
                {service.title}
              </h3>
            </button>
          ))}
        </div>

      </div>
    </section>
  );
}

export default Industry;