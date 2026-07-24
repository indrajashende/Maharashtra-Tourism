import { useState } from "react";

import adventure from "../../assets/images/adventure.png";
import beach from "../../assets/images/beach.png";
import fort from "../../assets/images/fort.png";
import heritage from "../../assets/images/heritage.png";
import hillstation from "../../assets/images/hillstation.png";
import rural from "../../assets/images/rural.png";
import spiritual from "../../assets/images/spiritual.png";
import wildlife from "../../assets/images/wildlife.png";

const experiences = [
  { title: "Forts", image: fort },
  { title: "Beaches", image: beach },
  { title: "Spiritual", image: spiritual },
  { title: "Wildlife", image: wildlife },
  { title: "Hill Stations", image: hillstation },
  { title: "Adventure", image: adventure },
  { title: "Heritage", image: heritage },
  { title: "Rural Stays", image: rural },
];

function Experience() {
  // मोबाईलवर सर्व कार्ड्स दाखवायचे की नाही यासाठी State
  const [showAllMobile, setShowAllMobile] = useState(false);

  return (
    <section className="w-full bg-white py-6 sm:py-8 md:py-10">
      {/* Outer Wrapper - Matching Header & Navbar Alignment Exactly */}
      <div className="w-full px-4 sm:px-8 md:px-12 lg:px-16">
        
        {/* Heading Row */}
        <div className="relative flex flex-col items-center justify-center mb-6 sm:mb-8 text-center">
          <h2 className="m-0 flex flex-col items-center gap-1 sm:gap-2 font-['Playfair_Display',serif]">
            <small className="text-sm sm:text-base md:text-lg font-semibold tracking-widest text-gray-600">
              Discover the
            </small>
            <span className="text-2xl sm:text-3xl md:text-4xl lg:text-[42px] font-extrabold text-gray-900 leading-tight">
              Heart of <strong className="text-[#f97316]">Maharashtra</strong>
            </span>
          </h2>

          {/* Desktop/Tablet वरील View All Button (नेहमी दिसेल) */}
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

        {/* Experience Cards Grid */}
        <div className="grid grid-cols-2 sm:grid-cols-4 xl:grid-cols-8 gap-3 sm:gap-4 md:gap-5">
          {experiences.map((item, index) => (
            <div
              key={item.title}
              /* मोबाईल स्क्रीनवर ४ पेक्षा जास्त कार्ड असतील आणि showAllMobile false असेल तर हायडिंग लागू होईल */
              className={`group flex-col items-center text-center cursor-pointer min-w-0 ${
                index >= 4 && !showAllMobile ? "hidden sm:flex" : "flex"
              }`}
            >
              {/* Image Container with Hover Zoom */}
              <div className="w-full h-36 sm:h-40 md:h-44 xl:h-[155px] overflow-hidden rounded-xl bg-gray-100 relative">
                <img
                  src={item.image}
                  alt={item.title}
                  className="w-full h-full object-cover transition-transform duration-300 group-hover:scale-105"
                />
              </div>

              {/* Title */}
              <h3 className="m-0 mt-2.5 font-['Poppins',sans-serif] text-xs sm:text-sm font-semibold text-gray-800 group-hover:text-[#f97316] transition-colors duration-200">
                {item.title}
              </h3>
            </div>
          ))}
        </div>

        {/* Mobile View All / Show Less Button (इमेजेसच्या खाली फक्त मोबाईलवर दिसेल) */}
        <div className="mt-6 flex justify-center sm:hidden">
          <button
            onClick={() => setShowAllMobile(!showAllMobile)}
            className="px-6 py-2.5 bg-[#fff7ed] border border-[#f97316] text-[#f97316] font-['Poppins',sans-serif] text-xs font-semibold rounded-full shadow-sm flex items-center gap-2 active:scale-95 transition-all"
          >
            <span>{showAllMobile ? "Show Less Experiences" : "View All Experiences"}</span>
            <span className="text-sm">{showAllMobile ? "↑" : "↓"}</span>
          </button>
        </div>

      </div>
    </section>
  );
}

export default Experience;