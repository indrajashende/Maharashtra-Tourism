import { useState } from "react";

import ajanta from "../../assets/images/ajanta.png";
import tadoba from "../../assets/images/tadoba.png";
import ratnagiri from "../../assets/images/ratnagiri.png";
import shirdi from "../../assets/images/spiritual.png";

const destinations = [
  {
    image: ajanta,
    title: "Ajanta & Ellora Caves",
    subtitle: "UNESCO World Heritage Sites",
    button: "Book now",
  },
  {
    image: tadoba,
    title: "Tadoba Tiger Reserve",
    subtitle: "Maharashtra's Wild Pride",
    button: "Book safari",
  },
  {
    image: ratnagiri,
    title: "Ratnagiri Beaches",
    subtitle: "Sun, Sand & Serenity",
    button: "Book MTDC Resort",
  },
  {
    image: shirdi,
    title: "Shirdi",
    subtitle: "Sai Baba's Blessings",
    button: "Plan visit",
  },
];

function Destinations() {
  const [showAllMobile, setShowAllMobile] = useState(false);

  return (
    <section className="w-full bg-white py-6 sm:py-8 md:py-10">
      {/* Outer Wrapper - Matching Experience Alignment Exactly */}
      <div className="w-full px-4 sm:px-8 md:px-12 lg:px-16">
        
        {/* Heading Row - Same as Experience Heading Structure */}
        <div className="relative flex flex-col items-center justify-center mb-6 sm:mb-8 text-center">
          <h2 className="m-0 font-['Playfair_Display',serif] text-2xl sm:text-3xl md:text-4xl lg:text-[42px] font-extrabold text-[#222]">
            Popular <span className="text-[#f97316]">Destinations</span>
          </h2>

          {/* Desktop/Tablet View All Button */}
          <button 
            onClick={() => setShowAllMobile(!showAllMobile)}
            className="hidden sm:flex sm:absolute sm:right-0 sm:bottom-1 border-none bg-transparent font-['Poppins',sans-serif] text-xs sm:text-sm text-gray-700 hover:text-[#f97316] font-medium items-center gap-1 group cursor-pointer transition-colors duration-200"
          >
            {showAllMobile ? "Show Less" : "View All"}
            <span className="text-base sm:text-lg transition-transform duration-200 group-hover:translate-x-1">
              {showAllMobile ? "←" : "→"}
            </span>
          </button>
        </div>

        {/* Destination Cards Grid - Expanded Layout */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 md:gap-5 xl:gap-6">
          {destinations.map((destination, index) => (
            <div
              key={destination.title}
              className={`bg-white border border-[#f0dfd0] rounded-2xl overflow-hidden shadow-xs hover:shadow-lg hover:-translate-y-1 transition-all duration-300 flex-col ${
                index >= 2 && !showAllMobile ? "hidden sm:flex" : "flex"
              }`}
            >
              {/* Image */}
              <div className="w-full h-[200px] sm:h-[220px] md:h-[250px] lg:h-[260px] overflow-hidden">
                <img
                  src={destination.image}
                  alt={destination.title}
                  className="w-full h-full object-cover transition-transform duration-300 hover:scale-105"
                />
              </div>

              {/* Card Content */}
              <div className="p-4 font-['Poppins',sans-serif] flex flex-col items-start min-h-[115px] grow">
                <h3 className="m-0 text-sm sm:text-base font-bold text-[#222] leading-snug">
                  {destination.title}
                </h3>

                <p className="m-0 mt-1 mb-3 text-xs text-[#666]">
                  {destination.subtitle}
                </p>

                <button className="mt-auto px-4 py-2 bg-[#f97316] hover:bg-[#ea580c] text-white text-xs font-semibold rounded-md border-none cursor-pointer transition-colors duration-200">
                  {destination.button}
                </button>
              </div>
            </div>
          ))}
        </div>

        {/* Mobile View All / Show Less Button */}
        <div className="mt-6 flex justify-center sm:hidden">
          <button
            onClick={() => setShowAllMobile(!showAllMobile)}
            className="px-6 py-2.5 bg-[#fff7ed] border border-[#f97316] text-[#f97316] font-['Poppins',sans-serif] text-xs font-semibold rounded-full shadow-xs flex items-center gap-2 active:scale-95 transition-all"
          >
            <span>{showAllMobile ? "Show Less Destinations" : "View All Destinations"}</span>
            <span className="text-sm">{showAllMobile ? "↑" : "↓"}</span>
          </button>
        </div>

      </div>
    </section>
  );
}

export default Destinations;