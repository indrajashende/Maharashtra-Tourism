function Footer() {
  return (
    <footer className="w-full font-['Poppins',sans-serif]">
      
      {/* 1. CONTACT STRIP (White Background with Orange Bottom Border) */}
      <section className="w-full bg-white border-b-2 border-[#f97316] py-[20px] mt-[10px]">
        <div className="w-full px-4 sm:px-8 md:px-12 lg:px-16">
          <div className="flex flex-col md:flex-row items-start md:items-center justify-between gap-[20px] md:gap-[40px]">
            
            {/* Feedback & Grievance */}
            <div className="flex items-center gap-[15px] min-w-[280px]">
              <div className="w-[48px] h-[48px] rounded-full border-2 border-[#f97316] text-[#f97316] flex items-center justify-center shrink-0 font-bold text-[22px]">
                <svg className="w-6 h-6 stroke-[2]" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" d="M8 10h.01M12 10h.01M16 10h.01M9 16H5a2 2 0 01-2-2V6a2 2 0 012-2h14a2 2 0 012 2v8a2 2 0 01-2 2h-5l-5 5v-5z" />
                </svg>
              </div>
              <div>
                <h3 className="m-0 mb-[4px] text-[16px] font-bold text-[#222]">Feedback & Grievance</h3>
                <p className="m-0 text-[12px] text-[#666]">Share feedback or lodge a grievance</p>
              </div>
            </div>

            {/* Tourist Helpline */}
            <div className="flex items-center gap-[15px] min-w-[280px]">
              <div className="w-[48px] h-[48px] rounded-full border-2 border-[#f97316] text-[#f97316] flex items-center justify-center shrink-0 font-bold text-[22px]">
                <svg className="w-6 h-6 stroke-[2]" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z" />
                </svg>
              </div>
              <div>
                <h3 className="m-0 mb-[4px] text-[16px] font-bold text-[#222]">Tourist Helpline</h3>
                <p className="m-0 text-[12px] text-[#666] flex flex-wrap items-center">
                  <span>1800-123-1232</span>
                  <span className="mx-[14px] text-[#999]">|</span>
                  <a href="mailto:info@maharashtratourism.gov.in" className="hover:underline">
                    info@maharashtratourism.gov.in
                  </a>
                </p>
              </div>
            </div>

            {/* MTDC Offices */}
            <div className="flex items-center gap-[15px] min-w-[280px]">
              <div className="w-[48px] h-[48px] rounded-full border-2 border-[#f97316] text-[#f97316] flex items-center justify-center shrink-0 font-bold text-[22px]">
                <svg className="w-6 h-6 stroke-[2]" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" />
                  <path strokeLinecap="round" strokeLinejoin="round" d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" />
                </svg>
              </div>
              <div>
                <h3 className="m-0 mb-[4px] text-[16px] font-bold text-[#222]">MTDC Offices</h3>
                <p className="m-0 text-[12px] text-[#666]">Regional tourist offices across Maharashtra</p>
              </div>
            </div>

          </div>
        </div>
      </section>

      {/* 2. MAIN FOOTER (Exact Orange Gradient #ff6800 to #ee7e3c) */}
      <section className="w-full bg-gradient-to-b from-[#ff6800] to-[#ee7e3c] text-white pt-[30px] pb-[26px]">
        <div className="w-full px-4 sm:px-8 md:px-12 lg:px-16">
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-[1.5fr_0.8fr_1fr_1.6fr_1fr] gap-[30px] lg:gap-[45px]">
            
            {/* Brand Column */}
            <div>
              <h2 className="m-0 mb-[6px] text-[21px] font-bold leading-tight">Maharashtra Tourism</h2>
              <p className="m-0 text-[12px] leading-[1.5] text-white/95">
                Official website of the Department of Tourism,
                <br />
                Government of Maharashtra
              </p>

              {/* Social Buttons */}
              <div className="flex items-center gap-[12px] mt-[16px]">
                {/* Facebook */}
                <button className="w-[38px] h-[38px] rounded-full border-2 border-white bg-transparent text-white flex items-center justify-center cursor-pointer hover:bg-white hover:text-[#ff6800] transition-colors">
                  <svg className="w-4 h-4 fill-current" viewBox="0 0 24 24">
                    <path d="M24 12.073c0-6.627-5.373-12-12-12s-12 5.373-12 12c0 5.99 4.388 10.954 10.125 11.854v-8.385H7.078v-3.47h3.047V9.43c0-3.007 1.792-4.669 4.533-4.669 1.312 0 2.686.235 2.686.235v2.953H15.83c-1.491 0-1.956.925-1.956 1.874v2.25h3.328l-.532 3.47h-2.796v8.385C19.612 23.027 24 18.062 24 12.073z" />
                  </svg>
                </button>
                {/* Instagram */}
                <button className="w-[38px] h-[38px] rounded-full border-2 border-white bg-transparent text-white flex items-center justify-center cursor-pointer hover:bg-white hover:text-[#ff6800] transition-colors">
                  <svg className="w-4 h-4 fill-current" viewBox="0 0 24 24">
                    <path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zm0-2.163c-3.259 0-3.667.014-4.947.072-4.358.2-6.78 2.618-6.98 6.98-.059 1.281-.073 1.689-.073 4.948 0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98 1.281.058 1.689.072 4.948.072 3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98-1.281-.059-1.69-.073-4.949-.073zm0 5.838c-3.403 0-6.162 2.759-6.162 6.162s2.759 6.163 6.162 6.163 6.162-2.759 6.162-6.163c0-3.403-2.759-6.162-6.162-6.162zm0 10.162c-2.209 0-4-1.79-4-4 0-2.209 1.791-4 4-4s4 1.791 4 4c0 2.21-1.791 4-4 4zm6.406-11.845c-.796 0-1.441.645-1.441 1.44s.645 1.44 1.441 1.44c.795 0 1.439-.645 1.439-1.44s-.644-1.44-1.439-1.44z" />
                  </svg>
                </button>
                {/* Twitter / X */}
                <button className="w-[38px] h-[38px] rounded-full border-2 border-white bg-transparent text-white flex items-center justify-center cursor-pointer hover:bg-white hover:text-[#ff6800] transition-colors font-bold text-[16px]">
                  ✕
                </button>
                {/* YouTube */}
                <button className="w-[38px] h-[38px] rounded-full border-2 border-white bg-transparent text-white flex items-center justify-center cursor-pointer hover:bg-white hover:text-[#ff6800] transition-colors">
                  <svg className="w-4 h-4 fill-current" viewBox="0 0 24 24">
                    <path d="M23.498 6.186a3.016 3.016 0 0 0-2.122-2.136C19.505 3.545 12 3.545 12 3.545s-7.505 0-9.377.505A3.017 3.017 0 0 0 .502 6.186C0 8.07 0 12 0 12s0 3.93.502 5.814a3.016 3.016 0 0 0 2.122 2.136c1.871.505 9.376.505 9.376.505s7.505 0 9.377-.505a3.015 3.015 0 0 0 2.122-2.136C24 15.93 24 12 24 12s0-3.93-.502-5.814zM9.545 15.568V8.432L15.818 12l-6.273 3.568z" />
                  </svg>
                </button>
              </div>
            </div>

            {/* Explore Column */}
            <div className="flex flex-col gap-[7px]">
              <h3 className="m-0 mb-[6px] text-[17px] font-bold">Explore</h3>
              <a href="#destinations" className="text-[12px] text-white hover:underline">Destinations</a>
              <a href="#experiences" className="text-[12px] text-white hover:underline">Experiences</a>
              <a href="#districts" className="text-[12px] text-white hover:underline">Districts</a>
              <a href="#events" className="text-[12px] text-white hover:underline">Events</a>
            </div>

            {/* Book Column */}
            <div className="flex flex-col gap-[7px]">
              <h3 className="m-0 mb-[6px] text-[17px] font-bold">Book</h3>
              <a href="#hotels" className="text-[12px] text-white hover:underline">MTDC Hotels (mtdc.co.in)</a>
              <a href="#permits" className="text-[12px] text-white hover:underline">Safe & Permit (Forest Dept)</a>
              <a href="#trains" className="text-[12px] text-white hover:underline">Train & Bus</a>
              <a href="#packages" className="text-[12px] text-white hover:underline">Tour Packages</a>
            </div>

            {/* Quick Links Column */}
            <div className="flex flex-col gap-[7px]">
              <h3 className="m-0 mb-[6px] text-[17px] font-bold">Quick Links</h3>
              <a href="#accessibility" className="text-[12px] text-white hover:underline">Accessibility Statement</a>
              <a href="#privacy" className="text-[12px] text-white hover:underline">Privacy Policy</a>
              <a href="#terms" className="text-[12px] text-white hover:underline">Terms & Conditions</a>
              <a href="#sitemap" className="text-[12px] text-white hover:underline">Sitemap</a>
              <a href="#support" className="text-[12px] text-white hover:underline">Help & Support</a>
              <a href="#wim" className="text-[12px] text-white hover:underline">Web Information Manager (WIM)</a>
            </div>

            {/* Slogan */}
            <div className="lg:text-center font-bold">
              <div className="text-[20px] mb-[12px] leading-tight">
                महाराष्ट्र
                <br />
                माझा अभिमान!
              </div>
              <h3 className="m-0 mb-[5px] text-[17px] font-bold">Maharashtra</h3>
              <p className="m-0 text-[15px] font-normal leading-tight">
                Unlimited
                <br />
                Experiences!
              </p>
            </div>

          </div>
        </div>
      </section>

      {/* 3. BOTTOM BAR (#c94c00) */}
      <section className="w-full min-h-[38px] bg-[#c94c00] text-white text-[11px] py-[8px]">
        <div className="w-full px-4 sm:px-8 md:px-12 lg:px-16 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-[10px] sm:gap-[20px]">
          <div>
            © 2026 Maharashtra Tourism. Last updated: 21 Jul 2026
          </div>

          <div className="flex items-center gap-[18px]">
            <a href="#disclaimer" className="text-white hover:underline">Disclaimer</a>
            <span>|</span>
            <a href="#india" className="text-white hover:underline">National Portal of India</a>
          </div>
        </div>
      </section>

    </footer>
  );
}

export default Footer;