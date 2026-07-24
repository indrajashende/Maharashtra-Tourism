import { useState } from "react";
import {
  FiChevronDown,
  FiChevronRight,
  FiBriefcase,
  FiMenu,
  FiX,
} from "react-icons/fi";

const Navbar = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [mobileDestinationOpen, setMobileDestinationOpen] = useState(false);

  const [mobileRegionOpen, setMobileRegionOpen] = useState(false);
  const [mobileQuickOpen, setMobileQuickOpen] = useState(false);
  const [mobileDistrictOpen, setMobileDistrictOpen] = useState(false);

  // =========================
  // BY REGION
  // =========================
  const regions = [
    "Konkan Coast",
    "Pune Region",
    "Nashik Region",
    "Marathwada",
    "Vidarbha",
    "Khandesh",
  ];

  // =========================
  // QUICK PICKS
  // =========================
  const quickPicks = [
    "UNESCO Sites (5)",
    "Top 10 Destinations",
    "Cities & Gateways",
    "Offbeat Maharashtra",
  ];

  // =========================
  // ALL 36 DISTRICTS
  // =========================
  const districts = [
    "Ahilyanagar",
    "Akola",
    "Amravati",
    "Beed",
    "Bhandara",
    "Buldhana",
    "Chandrapur",
    "Chhatrapati Sambhajinagar",
    "Dharashiv",
    "Dhule",
    "Gadchiroli",
    "Gondia",
    "Hingoli",
    "Jalgaon",
    "Jalna",
    "Kolhapur",
    "Latur",
    "Mumbai City",
    "Mumbai Suburban",
    "Nagpur",
    "Nanded",
    "Nandurbar",
    "Nashik",
    "Palghar",
    "Parbhani",
    "Pune",
    "Raigad",
    "Ratnagiri",
    "Sangli",
    "Satara",
    "Sindhudurg",
    "Solapur",
    "Thane",
    "Wardha",
    "Washim",
    "Yavatmal",
  ];

  // =========================
  // EXPERIENCES
  // =========================
  const natureAdventure = [
    "Wildlife & Safaris",
    "Beaches & Konkan",
    "Hill Stations",
    "Adventure & Trekking",
  ];

  const cultureHeritage = [
    "Forts & Heritage Trails",
    "Caves — Ajanta·Ellora",
    "Spiritual & Pilgrimages",
    "Rural, Agro & Wine",
  ];

  return (
    <nav className="w-full bg-white border-b border-[#ececec] sticky top-0 z-50">

      {/* =====================================================
          MAIN NAVBAR
      ====================================================== */}

      <div className="w-full px-4 sm:px-8 md:px-12 lg:px-16 flex items-center justify-between h-[62px]">

        {/* MOBILE MENU BUTTON */}

        <button
          onClick={() => setIsOpen(!isOpen)}
          className="lg:hidden text-2xl text-gray-700 focus:outline-none p-1.5 rounded-md hover:bg-gray-100"
          aria-label="Toggle Menu"
        >
          {isOpen ? <FiX /> : <FiMenu />}
        </button>


        {/* =====================================================
            DESKTOP NAVIGATION
        ====================================================== */}

        <ul className="hidden lg:flex items-center gap-6 xl:gap-8 h-full">


          {/* =====================================================
              HOME
          ====================================================== */}

          <li className="relative h-[62px] flex items-center after:content-[''] after:absolute after:left-0 after:bottom-0 after:w-full after:h-[3px] after:bg-[#f97316] after:rounded-full">

            <a
              href="/"
              className="flex items-center text-[#f97316] font-['Poppins',sans-serif] text-sm xl:text-base font-semibold"
            >
              Home
            </a>

          </li>


          {/* =====================================================
              DESTINATIONS
          ====================================================== */}

          <li className="relative h-[62px] flex items-center group">

            {/* DESTINATION MAIN LINK */}

            <a
              href="/destinations"
              className="relative h-full flex items-center gap-1 text-[#262626] group-hover:text-[#f97316] font-['Poppins',sans-serif] text-sm xl:text-base font-medium transition-colors duration-200"
            >
              Destinations

              <FiChevronDown className="transition-transform duration-300 group-hover:rotate-180" />

              <span className="absolute left-0 bottom-0 w-0 h-[3px] bg-[#f97316] rounded-full transition-all duration-300 group-hover:w-full"></span>

            </a>


            {/* =====================================================
                DESTINATION MAIN DROPDOWN
            ====================================================== */}

            <div className="absolute left-0 top-[62px] w-[215px] bg-white border border-[#eeeeee] rounded-lg shadow-[0_8px_25px_rgba(0,0,0,0.10)] opacity-0 invisible group-hover:opacity-100 group-hover:visible transition-all duration-200">


              {/* =================================================
                  BY REGION
              ================================================== */}

              <div className="relative group/region">

                <div className="flex items-center justify-between px-5 py-3.5 text-sm text-[#262626] font-medium cursor-pointer transition-colors duration-200 hover:bg-[#fff7ed] hover:text-[#f97316] first:rounded-t-lg last:rounded-b-lg">

                  <span>By Region</span>

                  <FiChevronRight className="text-gray-400" />

                </div>


                {/* =================================================
                    REGION SIDE DROPDOWN
                ================================================== */}

                <div className="absolute left-full top-0 ml-1 w-[220px] bg-white border border-[#eeeeee] rounded-lg shadow-[0_8px_25px_rgba(0,0,0,0.10)] opacity-0 invisible group-hover/region:opacity-100 group-hover/region:visible transition-all duration-200">

                {regions.map((region, index) => (

  <a
    href={
      region === "Konkan Coast"
        ? "/destinations/konkan-coast"
        : region === "Pune Region"
          ? "/destinations/pune-region"
          : region === "Nashik Region"
            ? "/destinations/nashik-region"
            : region === "Marathwada"
              ? "/destinations/marathwada-region"
              : region === "Vidarbha"
                ? "/destinations/vidarbha-region"
                : region === "Khandesh"
                  ? "/destinations/khandesh-region"
                  : "#"
    }
    key={index}
    className="block px-5 py-3 text-sm text-[#262626] hover:bg-[#fff7ed] hover:text-[#f97316] transition-colors duration-200"
  >
    {region}
  </a>

))}

                </div>

              </div>


              {/* =================================================
                  QUICK PICKS
              ================================================== */}

              <div className="relative group/quick">

                <div className="flex items-center justify-between px-5 py-3.5 text-sm text-[#262626] font-medium cursor-pointer transition-colors duration-200 hover:bg-[#fff7ed] hover:text-[#f97316] rounded-b-lg">
                  <span>Quick Picks</span>

                  <FiChevronRight className="text-gray-400" />

                </div>


                {/* =================================================
                    QUICK PICKS SIDE DROPDOWN
                ================================================== */}

                <div className="absolute left-full top-0 ml-1 w-[235px] bg-white border border-[#eeeeee] rounded-lg shadow-[0_8px_25px_rgba(0,0,0,0.10)] opacity-0 invisible group-hover/quick:opacity-100 group-hover/quick:visible transition-all duration-200">

                  {quickPicks.map((item, index) => (

                    <a
                      href="#"
                      key={index}
                      className="block px-5 py-3 text-sm text-[#262626] transition-colors duration-200 hover:bg-[#fff7ed] hover:text-[#f97316] first:rounded-t-lg last:rounded-b-lg"
                    >
                      {item}
                    </a>

                  ))}

                </div>

              </div>


              {/* =================================================
                  DISTRICT
              ================================================== */}

              <div className="relative group/district">

                <div className="flex items-center justify-between px-5 py-3.5 text-sm text-[#262626] font-medium cursor-pointer transition-colors duration-200 hover:bg-[#fff7ed] hover:text-[#f97316] rounded-b-lg">
                  <span>District</span>

                  <FiChevronRight className="text-gray-400" />

                </div>


                {/* =================================================
                    DISTRICT SIDE DROPDOWN
                ================================================== */}

                <div className="absolute left-full top-0 ml-1 w-[390px] bg-white border border-[#eeeeee] rounded-lg shadow-[0_8px_25px_rgba(0,0,0,0.10)] opacity-0 invisible group-hover/district:opacity-100 group-hover/district:visible transition-all duration-200">

                  <div className="grid grid-cols-2 gap-x-2 gap-y-0 p-3 max-h-[430px] overflow-y-auto">

                    {districts.map((district, index) => (

                      <a
                        href="#"
                        key={index}
                        className="px-3 py-2.5 text-sm text-[#262626] rounded-md transition-colors duration-200 hover:bg-[#fff7ed] hover:text-[#f97316]"
                      >
                        {district}
                      </a>

                    ))}

                  </div>

                </div>

              </div>

            </div>

          </li>


          {/* =====================================================
              EXPERIENCES
          ====================================================== */}

          <li className="relative h-[62px] flex items-center group">

            {/* EXPERIENCE MAIN LINK */}

            <a
              href="/experiences"
              className="relative h-full flex items-center gap-1 text-[#262626] group-hover:text-[#f97316] font-['Poppins',sans-serif] text-sm xl:text-base font-medium transition-colors duration-200"
            >
              Experiences

              <FiChevronDown className="transition-transform duration-300 group-hover:rotate-180" />

              <span className="absolute left-0 bottom-0 w-0 h-[3px] bg-[#f97316] rounded-full transition-all duration-300 group-hover:w-full"></span>

            </a>


            {/* =====================================================
                EXPERIENCE MAIN DROPDOWN
            ====================================================== */}

            <div className="absolute left-0 top-[62px] w-[240px] bg-white border border-[#eeeeee] rounded-lg shadow-[0_8px_25px_rgba(0,0,0,0.10)] opacity-0 invisible group-hover:opacity-100 group-hover:visible transition-all duration-200">


              {/* =================================================
                  NATURE & ADVENTURE
              ================================================== */}

              <div className="relative group/nature">

                <div className="flex items-center justify-between px-5 py-3.5 text-sm text-[#262626] font-medium cursor-pointer transition-colors duration-200 hover:bg-[#fff7ed] hover:text-[#f97316] first:rounded-t-lg last:rounded-b-lg">

                  <span>Nature & Adventure</span>

                  <FiChevronRight className="text-gray-400" />

                </div>


                {/* =================================================
                    NATURE SIDE DROPDOWN
                ================================================== */}

                <div className="absolute left-full top-0 ml-1 w-[250px] bg-white border border-[#eeeeee] rounded-lg shadow-[0_8px_25px_rgba(0,0,0,0.10)] opacity-0 invisible group-hover/nature:opacity-100 group-hover/nature:visible transition-all duration-200">

                  {natureAdventure.map((item, index) => (

                    <a
                      href="#"
                      key={index}
                      className="block px-5 py-3 text-sm text-[#262626] transition-colors duration-200 hover:bg-[#fff7ed] hover:text-[#f97316] first:rounded-t-lg last:rounded-b-lg"
                    >
                      {item}
                    </a>

                  ))}

                </div>

              </div>


              {/* =================================================
                  CULTURE & HERITAGE
              ================================================== */}

              <div className="relative group/culture">

                <div className="flex items-center justify-between px-5 py-3.5 text-sm text-[#262626] font-medium cursor-pointer transition-colors duration-200 hover:bg-[#fff7ed] hover:text-[#f97316] rounded-b-lg">
                  <span>Culture & Heritage</span>

                  <FiChevronRight className="text-gray-400" />

                </div>


                {/* =================================================
                    CULTURE SIDE DROPDOWN
                ================================================== */}

                <div className="absolute left-full top-0 ml-1 w-[260px] bg-white border border-[#eeeeee] rounded-lg shadow-[0_8px_25px_rgba(0,0,0,0.10)] opacity-0 invisible group-hover/culture:opacity-100 group-hover/culture:visible transition-all duration-200">

                  {cultureHeritage.map((item, index) => (

                    <a
                      href="#"
                      key={index}
                      className="block px-5 py-3 text-sm text-[#262626] transition-colors duration-200 hover:bg-[#fff7ed] hover:text-[#f97316] first:rounded-t-lg last:rounded-b-lg"
                    >
                      {item}
                    </a>

                  ))}

                </div>

              </div>

            </div>

          </li>


          {/* =====================================================
              PLAN YOUR TRIP
          ====================================================== */}

          {/* =====================================================
    PLAN YOUR TRIP
====================================================== */}

          <li className="relative h-[62px] flex items-center group">

            {/* PLAN YOUR TRIP MAIN LINK */}

            <a
              href="/plan-your-trip"
              className="relative h-full flex items-center gap-1 text-[#262626] group-hover:text-[#f97316] font-['Poppins',sans-serif] text-sm xl:text-base font-medium transition-colors duration-200"
            >
              Plan your trip

              <FiChevronDown className="transition-transform duration-300 group-hover:rotate-180" />

              {/* Bottom Hover Line */}
              <span className="absolute left-0 bottom-0 w-0 h-[3px] bg-[#f97316] rounded-full transition-all duration-300 group-hover:w-full"></span>

            </a>


            {/* =====================================================
      PLAN YOUR TRIP MAIN DROPDOWN
      Plan | Practical
  ====================================================== */}

            <div className="absolute left-0 top-[62px] w-[230px] bg-white border border-[#eeeeee] rounded-lg shadow-[0_8px_25px_rgba(0,0,0,0.10)] opacity-0 invisible group-hover:opacity-100 group-hover:visible transition-all duration-200">


              {/* =================================================
        PLAN
    ================================================== */}

              <div className="relative group/plan">

                <div className="flex items-center justify-between px-5 py-3.5 text-sm text-[#262626] font-medium cursor-pointer transition-colors duration-200 hover:bg-[#fff7ed] hover:text-[#f97316] rounded-t-lg">

                  <span>Plan</span>

                  <FiChevronRight className="text-gray-400" />

                </div>


                {/* =================================================
          PLAN SIDE DROPDOWN
      ================================================== */}

                <div className="absolute left-full top-0 ml-1 w-[270px] bg-white border border-[#eeeeee] rounded-lg shadow-[0_8px_25px_rgba(0,0,0,0.10)] opacity-0 invisible group-hover/plan:opacity-100 group-hover/plan:visible transition-all duration-200">

                  <a
                    href="#"
                    className="block px-5 py-3 text-sm text-[#262626] transition-colors duration-200 hover:bg-[#fff7ed] hover:text-[#f97316] first:rounded-t-lg last:rounded-b-lg"
                  >
                    Itinerary Builder
                  </a>

                  <a
                    href="#"
                    className="block px-5 py-3 text-sm text-[#262626] transition-colors duration-200 hover:bg-[#fff7ed] hover:text-[#f97316]"
                  >
                    Suggested Itineraries
                  </a>

                  <a
                    href="#"
                    className="block px-5 py-3 text-sm text-[#262626] transition-colors duration-200 hover:bg-[#fff7ed] hover:text-[#f97316]"
                  >
                    Interactive Tourist Map
                  </a>

                  <a
                    href="#"
                    className="block px-5 py-3 text-sm text-[#262626] transition-colors duration-200 hover:bg-[#fff7ed] hover:text-[#f97316] first:rounded-t-lg last:rounded-b-lg"
                  >
                    Weather & Best Season
                  </a>

                </div>

              </div>


              {/* =================================================
        PRACTICAL
    ================================================== */}

              <div className="relative group/practical">

                <div className="flex items-center justify-between px-5 py-3.5 text-sm text-[#262626] font-medium cursor-pointer transition-colors duration-200 hover:bg-[#fff7ed] hover:text-[#f97316] rounded-b-lg">

                  <span>Practical</span>

                  <FiChevronRight className="text-gray-400" />

                </div>


                {/* =================================================
          PRACTICAL SIDE DROPDOWN
      ================================================== */}

                <div className="absolute left-full top-0 ml-1 w-[280px] bg-white border border-[#eeeeee] rounded-lg shadow-[0_8px_25px_rgba(0,0,0,0.10)] opacity-0 invisible group-hover/practical:opacity-100 group-hover/practical:visible transition-all duration-200">

                  <a
                    href="#"
                    className="block px-5 py-3 text-sm text-[#262626] transition-colors duration-200 hover:bg-[#fff7ed] hover:text-[#f97316] first:rounded-t-lg"
                  >
                    How to Reach
                  </a>

                  <a
                    href="#"
                    className="block px-5 py-3 text-sm text-[#262626] transition-colors duration-200 hover:bg-[#fff7ed] hover:text-[#f97316]"
                  >
                    Travel Tips & Safety
                  </a>

                  <a
                    href="#"
                    className="block px-5 py-3 text-sm text-[#262626] transition-colors duration-200 hover:bg-[#fff7ed] hover:text-[#f97316]"
                  >
                    e-Brochures & Guides
                  </a>

                  <a
                    href="#"
                    className="block px-5 py-3 text-sm text-[#262626] transition-colors duration-200 hover:bg-[#fff7ed] hover:text-[#f97316] last:rounded-b-lg"
                  >
                    Helpline & Tourist Offices
                  </a>

                </div>

              </div>

            </div>

          </li>

          {/* =====================================================
              BOOK
          ====================================================== */}

          {/* =====================================================
    BOOK
====================================================== */}

          <li className="relative h-[62px] flex items-center group">

            {/* BOOK MAIN LINK */}

            <a
              href="/book"
              className="relative h-full flex items-center gap-1 text-[#262626] group-hover:text-[#f97316] font-['Poppins',sans-serif] text-sm xl:text-base font-medium transition-colors duration-200"
            >
              Book

              <FiChevronDown className="transition-transform duration-300 group-hover:rotate-180" />

              {/* Bottom Hover Line */}
              <span className="absolute left-0 bottom-0 w-0 h-[3px] bg-[#f97316] rounded-full transition-all duration-300 group-hover:w-full"></span>

            </a>


            {/* =====================================================
      BOOK MAIN DROPDOWN
      Stay & Tour | Permits & Tickets
  ====================================================== */}

            <div className="absolute left-0 top-[62px] w-[230px] bg-white border border-[#eeeeee] rounded-lg shadow-[0_8px_25px_rgba(0,0,0,0.10)] opacity-0 invisible group-hover:opacity-100 group-hover:visible transition-all duration-200">


              {/* =================================================
        STAY & TOUR
    ================================================== */}

              <div className="relative group/stay">

                <div className="flex items-center justify-between px-5 py-3.5 text-sm text-[#262626] font-medium cursor-pointer transition-colors duration-200 hover:bg-[#fff7ed] hover:text-[#f97316] rounded-t-lg">

                  <span>Stay & Tour</span>

                  <FiChevronRight className="text-gray-400" />

                </div>


                {/* =================================================
          STAY & TOUR SIDE DROPDOWN
      ================================================== */}

                <div className="absolute left-full top-0 ml-1 w-[270px] bg-white border border-[#eeeeee] rounded-lg shadow-[0_8px_25px_rgba(0,0,0,0.10)] opacity-0 invisible group-hover/stay:opacity-100 group-hover/stay:visible transition-all duration-200">

                  <a
                    href="#"
                    className="block px-5 py-3 text-sm text-[#262626] transition-colors duration-200 hover:bg-[#fff7ed] hover:text-[#f97316] first:rounded-t-lg"
                  >
                    MTDC Hotels & Resorts
                  </a>

                  <a
                    href="#"
                    className="block px-5 py-3 text-sm text-[#262626] transition-colors duration-200 hover:bg-[#fff7ed] hover:text-[#f97316]"
                  >
                    Tour Packages
                  </a>

                  <a
                    href="#"
                    className="block px-5 py-3 text-sm text-[#262626] transition-colors duration-200 hover:bg-[#fff7ed] hover:text-[#f97316] last:rounded-b-lg"
                  >
                    Houseboats & Beach Stays
                  </a>

                </div>

              </div>


              {/* =================================================
        PERMITS & TICKETS
    ================================================== */}

              <div className="relative group/permits">

                <div className="flex items-center justify-between px-5 py-3.5 text-sm text-[#262626] font-medium cursor-pointer transition-colors duration-200 hover:bg-[#fff7ed] hover:text-[#f97316] rounded-b-lg">

                  <span>Permits & Tickets</span>

                  <FiChevronRight className="text-gray-400" />

                </div>


                {/* =================================================
          PERMITS & TICKETS SIDE DROPDOWN
      ================================================== */}

                <div className="absolute left-full top-0 ml-1 w-[280px] bg-white border border-[#eeeeee] rounded-lg shadow-[0_8px_25px_rgba(0,0,0,0.10)] opacity-0 invisible group-hover/permits:opacity-100 group-hover/permits:visible transition-all duration-200">

                  <a
                    href="#"
                    className="block px-5 py-3 text-sm text-[#262626] transition-colors duration-200 hover:bg-[#fff7ed] hover:text-[#f97316] first:rounded-t-lg"
                  >
                    Wildlife Safari e-Permits
                  </a>

                  <a
                    href="#"
                    className="block px-5 py-3 text-sm text-[#262626] transition-colors duration-200 hover:bg-[#fff7ed] hover:text-[#f97316]"
                  >
                    Forts, Caves & Museums
                  </a>

                  <a
                    href="#"
                    className="block px-5 py-3 text-sm text-[#262626] transition-colors duration-200 hover:bg-[#fff7ed] hover:text-[#f97316] last:rounded-b-lg"
                  >
                    My Bookings / Sign in
                  </a>

                </div>

              </div>

            </div>

          </li>


          {/* =====================================================
              EVENTS
          ====================================================== */}
          {/* =====================================================
    EVENTS
====================================================== */}

          <li className="relative h-[62px] flex items-center group">

            {/* EVENTS MAIN LINK */}

            <a
              href="/events"
              className="relative h-full flex items-center gap-1 text-[#262626] group-hover:text-[#f97316] font-['Poppins',sans-serif] text-sm xl:text-base font-medium transition-colors duration-200"
            >
              Events

              <FiChevronDown className="transition-transform duration-300 group-hover:rotate-180" />

              {/* Bottom Hover Line */}
              <span className="absolute left-0 bottom-0 w-0 h-[3px] bg-[#f97316] rounded-full transition-all duration-300 group-hover:w-full"></span>

            </a>


            {/* =====================================================
      EVENTS MAIN DROPDOWN
      Browse | Media Room
  ====================================================== */}

            <div className="absolute left-0 top-[62px] w-[230px] bg-white border border-[#eeeeee] rounded-lg shadow-[0_8px_25px_rgba(0,0,0,0.10)] opacity-0 invisible group-hover:opacity-100 group-hover:visible transition-all duration-200">


              {/* =================================================
        BROWSE
    ================================================== */}

              <div className="relative group/browse">

                <div className="flex items-center justify-between px-5 py-3.5 text-sm text-[#262626] font-medium cursor-pointer transition-colors duration-200 hover:bg-[#fff7ed] hover:text-[#f97316] rounded-t-lg">

                  <span>Browse</span>

                  <FiChevronRight className="text-gray-400" />

                </div>


                {/* =================================================
          BROWSE SIDE DROPDOWN
      ================================================== */}

                <div className="absolute left-full top-0 ml-1 w-[280px] bg-white border border-[#eeeeee] rounded-lg shadow-[0_8px_25px_rgba(0,0,0,0.10)] opacity-0 invisible group-hover/browse:opacity-100 group-hover/browse:visible transition-all duration-200">

                  <a
                    href="#"
                    className="block px-5 py-3 text-sm text-[#262626] transition-colors duration-200 hover:bg-[#fff7ed] hover:text-[#f97316] first:rounded-t-lg"
                  >
                    Festival Calendar
                  </a>

                  <a
                    href="#"
                    className="block px-5 py-3 text-sm text-[#262626] transition-colors duration-200 hover:bg-[#fff7ed] hover:text-[#f97316]"
                  >
                    This Month in Maharashtra
                  </a>

                  <a
                    href="#"
                    className="block px-5 py-3 text-sm text-[#262626] transition-colors duration-200 hover:bg-[#fff7ed] hover:text-[#f97316] last:rounded-b-lg"
                  >
                    Signature Events
                  </a>

                </div>

              </div>


              {/* =================================================
        MEDIA ROOM
    ================================================== */}

              <div className="relative group/media">

                <div className="flex items-center justify-between px-5 py-3.5 text-sm text-[#262626] font-medium cursor-pointer transition-colors duration-200 hover:bg-[#fff7ed] hover:text-[#f97316] rounded-b-lg">

                  <span>Media Room</span>

                  <FiChevronRight className="text-gray-400" />

                </div>


                {/* =================================================
          MEDIA ROOM SIDE DROPDOWN
      ================================================== */}

                <div className="absolute left-full top-0 ml-1 w-[280px] bg-white border border-[#eeeeee] rounded-lg shadow-[0_8px_25px_rgba(0,0,0,0.10)] opacity-0 invisible group-hover/media:opacity-100 group-hover/media:visible transition-all duration-200">

                  <a
                    href="#"
                    className="block px-5 py-3 text-sm text-[#262626] transition-colors duration-200 hover:bg-[#fff7ed] hover:text-[#f97316] first:rounded-t-lg"
                  >
                    Photo & Video Galleries
                  </a>

                  <a
                    href="#"
                    className="block px-5 py-3 text-sm text-[#262626] transition-colors duration-200 hover:bg-[#fff7ed] hover:text-[#f97316]"
                  >
                    360° Virtual Tours
                  </a>

                  <a
                    href="#"
                    className="block px-5 py-3 text-sm text-[#262626] transition-colors duration-200 hover:bg-[#fff7ed] hover:text-[#f97316] last:rounded-b-lg"
                  >
                    News & Press Releases
                  </a>

                </div>

              </div>

            </div>

          </li>

        </ul>


        {/* =====================================================
            TOURISM INDUSTRY BUTTON
        ====================================================== */}

        <button className="h-[40px] px-4 flex items-center gap-2 bg-[#fff7ed] border border-[#f97316] rounded-lg text-[#f97316] font-['Poppins',sans-serif] text-sm font-semibold transition-all duration-300 hover:bg-[#f97316] hover:text-white shrink-0 cursor-pointer ml-auto lg:ml-0">

          <FiBriefcase className="text-base shrink-0" />

          <span className="whitespace-nowrap">
            Tourism Industry
          </span>

        </button>

      </div>


      {/* =====================================================
          MOBILE MENU
      ====================================================== */}

      {isOpen && (

        <div className="lg:hidden bg-white border-b border-[#ececec] px-6 pt-2 pb-5 font-['Poppins',sans-serif]">

          {/* HOME */}

          <a
            href="/"
            className="block text-[#f97316] font-semibold py-3 border-b border-[#f1f1f1]"
          >
            Home
          </a>


          {/* =====================================================
              MOBILE DESTINATIONS
          ====================================================== */}

          <div className="border-b border-[#f1f1f1]">

            <button
              onClick={() =>
                setMobileDestinationOpen(!mobileDestinationOpen)
              }
              className="w-full flex items-center justify-between text-[#262626] font-medium py-3"
            >
              Destinations

              <FiChevronDown
                className={`transition-transform duration-300 ${mobileDestinationOpen ? "rotate-180" : ""
                  }`}
              />

            </button>


            {mobileDestinationOpen && (

              <div className="pb-3 pl-3">

                {/* BY REGION */}

                <div className="border-b border-[#f1f1f1]">

                  <button
                    onClick={() =>
                      setMobileRegionOpen(!mobileRegionOpen)
                    }
                    className="w-full flex items-center justify-between py-3 pr-2 text-sm font-medium text-[#262626]"
                  >
                    By Region

                    <FiChevronDown
                      className={`transition-transform duration-300 ${mobileRegionOpen ? "rotate-180" : ""
                        }`}
                    />

                  </button>


                  {mobileRegionOpen && (

                    <div className="pb-3 pl-3">

                      {regions.map((region, index) => (

                        <a
                          href="#"
                          key={index}
                          className="block text-sm text-gray-600 py-2 hover:text-[#f97316]"
                        >
                          {region}
                        </a>

                      ))}

                    </div>

                  )}

                </div>


                {/* QUICK PICKS */}

                <div className="border-b border-[#f1f1f1]">

                  <button
                    onClick={() =>
                      setMobileQuickOpen(!mobileQuickOpen)
                    }
                    className="w-full flex items-center justify-between py-3 pr-2 text-sm font-medium text-[#262626]"
                  >
                    Quick Picks

                    <FiChevronDown
                      className={`transition-transform duration-300 ${mobileQuickOpen ? "rotate-180" : ""
                        }`}
                    />

                  </button>


                  {mobileQuickOpen && (

                    <div className="pb-3 pl-3">

                      {quickPicks.map((item, index) => (

                        <a
                          href="#"
                          key={index}
                          className="block text-sm text-gray-600 py-2 hover:text-[#f97316]"
                        >
                          {item}
                        </a>

                      ))}

                    </div>

                  )}

                </div>


                {/* DISTRICT */}

                <div>

                  <button
                    onClick={() =>
                      setMobileDistrictOpen(!mobileDistrictOpen)
                    }
                    className="w-full flex items-center justify-between py-3 pr-2 text-sm font-medium text-[#262626]"
                  >
                    District

                    <FiChevronDown
                      className={`transition-transform duration-300 ${mobileDistrictOpen ? "rotate-180" : ""
                        }`}
                    />

                  </button>


                  {mobileDistrictOpen && (

                    <div className="grid grid-cols-2 gap-x-3 pb-3 pl-3">

                      {districts.map((district, index) => (

                        <a
                          href="#"
                          key={index}
                          className="block text-sm text-gray-600 py-2 hover:text-[#f97316]"
                        >
                          {district}
                        </a>

                      ))}

                    </div>

                  )}

                </div>

              </div>

            )}

          </div>


          {/* EXPERIENCES */}

          <a
            href="/"
            className="flex items-center justify-between text-[#262626] font-medium py-3 border-b border-[#f1f1f1]"
          >
            Experiences

            <FiChevronDown />

          </a>


          {/* PLAN YOUR TRIP */}

          <a
            href="/"
            className="flex items-center justify-between text-[#262626] font-medium py-3 border-b border-[#f1f1f1]"
          >
            Plan your trip

            <FiChevronDown />

          </a>


          {/* BOOK */}

          <a
            href="/"
            className="flex items-center justify-between text-[#262626] font-medium py-3 border-b border-[#f1f1f1]"
          >
            Book

            <FiChevronDown />

          </a>


          {/* EVENTS */}

          <a
            href="/"
            className="flex items-center justify-between text-[#262626] font-medium py-3"
          >
            Events

            <FiChevronDown />

          </a>

        </div>

      )}

    </nav>
  );
};

export default Navbar;