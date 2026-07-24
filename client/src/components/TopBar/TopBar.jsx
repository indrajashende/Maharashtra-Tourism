const TopBar = () => {
  return (
    <div className="w-full bg-[#EA580C] text-white font-['Poppins',sans-serif] text-[12px] py-1.5">
      {/* Margins & Padding removed to touch edges perfectly */}
      <div className="w-full px-2 sm:px-4 flex flex-wrap justify-between items-center gap-2">
        
        {/* Left Side: Government of Maharashtra Pill Button */}
        <div className="flex items-center gap-2 shrink-0">
          <button className="h-[28px] px-3 flex items-center justify-center gap-2 bg-white/10 border border-white/25 rounded-md text-white text-[12px] font-medium transition-all duration-200 hover:bg-white hover:text-[#EA580C] cursor-pointer">
            <svg className="w-3.5 h-3.5 stroke-[2]" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" d="M4 15s1-1 4-1 5 2 8 2 4-1 4-1V3s-1 1-4 1-5-2-8-2-4 1-4 1v12zM4 22v-7" />
            </svg>
            <span>Government of Maharashtra</span>
          </button>
        </div>

        {/* Right Side: All Tools & Buttons */}
        <div className="flex items-center gap-1.5 ml-auto flex-wrap">
          
          <button className="h-[28px] px-2.5 flex items-center justify-center bg-white/10 border border-white/25 rounded-md text-white text-[11px] font-medium transition-all duration-200 hover:bg-white hover:text-[#EA580C] whitespace-nowrap cursor-pointer">
            Skip to main content
          </button>

          <button className="h-[28px] px-2.5 flex items-center justify-center gap-1.5 bg-white/10 border border-white/25 rounded-md text-white text-[11px] font-medium transition-all duration-200 hover:bg-white hover:text-[#EA580C] whitespace-nowrap cursor-pointer">
            <svg className="w-3.5 h-3.5 stroke-[2]" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" d="M11 5L6 9H2v6h4l5 4V5zM15.54 8.46a5 5 0 010 7.07M19.07 4.93a10 10 0 010 14.14" />
            </svg>
            <span>Screen reader access</span>
          </button>

          <button className="h-[28px] px-2.5 flex items-center justify-center gap-1.5 bg-white/10 border border-white/25 rounded-md text-white text-[11px] font-medium transition-all duration-200 hover:bg-white hover:text-[#EA580C] whitespace-nowrap cursor-pointer">
            <svg className="w-3.5 h-3.5 stroke-[2]" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z" />
            </svg>
            <span>Contact</span>
          </button>

          {/* Font Sizes */}
          <button className="h-[28px] px-2 min-w-[28px] font-semibold flex items-center justify-center bg-white/10 border border-white/25 rounded-md text-white text-[11px] transition-all duration-200 hover:bg-white hover:text-[#EA580C] cursor-pointer">
            A-
          </button>

          <button className="h-[28px] px-2 min-w-[28px] font-semibold flex items-center justify-center bg-white/10 border border-white/25 rounded-md text-white text-[11px] transition-all duration-200 hover:bg-white hover:text-[#EA580C] cursor-pointer">
            A
          </button>

          <button className="h-[28px] px-2 min-w-[28px] font-semibold flex items-center justify-center bg-white/10 border border-white/25 rounded-md text-white text-[11px] transition-all duration-200 hover:bg-white hover:text-[#EA580C] cursor-pointer">
            A+
          </button>

          {/* Language Switch */}
          <button className="h-[28px] px-2.5 flex items-center justify-center gap-1.5 bg-white/10 border border-white/25 rounded-md text-white text-[11px] font-medium transition-all duration-200 hover:bg-white hover:text-[#EA580C] whitespace-nowrap cursor-pointer">
            <svg className="w-3.5 h-3.5 stroke-[2]" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" d="M21 12a9 9 0 01-9 9m9-9a9 9 0 00-9-9m9 9H3m9 9a9 9 0 01-9-9m9 9c1.657 0 3-4.03 3-9s-1.343-9-3-9m0 18c-1.657 0-3-4.03-3-9s1.343-9 3-9m-9 9a9 9 0 019-9" />
            </svg>
            <span>English | मराठी</span>
          </button>

          {/* India.gov.in */}
          <button className="h-[28px] px-2.5 flex items-center justify-center bg-white/10 border border-white/25 rounded-md text-white text-[11px] font-medium transition-all duration-200 hover:bg-white hover:text-[#EA580C] whitespace-nowrap cursor-pointer">
            India.gov.in
          </button>

        </div>

      </div>
    </div>
  );
};

export default TopBar;