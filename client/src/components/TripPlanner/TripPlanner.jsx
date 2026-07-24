import { useEffect, useRef, useState } from "react";
import maharashtraMap from "../../assets/images/Maharashtra.svg";

const tools = [
  {
    title: "Itinerary Builder",
    description: "Plan day by day",
  },
  {
    title: "Interactive Map",
    description: "Explore Maharashtra",
  },
  {
    title: "Weather Updates",
    description: "Check forecast",
  },
  {
    title: "Travel Guide",
    description: "Essential info & tips",
  },
];

const districtData = {
  mumbai_city: {
    division: "Konkan Division",
    desc: "Financial capital of India.",
    link: "https://maharashtratourism.gov.in/districts/mumbai-city/",
  },
  mumbai_suburban: {
    division: "Konkan Division",
    desc: "Urban tourism and entertainment district.",
    link: "https://maharashtratourism.gov.in/districts/mumbai-suburban/",
  },
  thane: {
    division: "Konkan Division",
    desc: "Lakes, hills and urban tourism.",
    link: "https://maharashtratourism.gov.in/districts/thane/",
  },
  raigad: {
    division: "Konkan Division",
    desc: "Historic forts and coastal tourism.",
    link: "https://maharashtratourism.gov.in/districts/raigad/",
  },
  ratnagiri: {
    division: "Konkan Division",
    desc: "Konkan beaches and Alphonso mango region.",
    link: "https://maharashtratourism.gov.in/districts/ratnagiri/",
  },
  sindhudurg: {
    division: "Konkan Division",
    desc: "Sea forts and coastal heritage.",
    link: "https://maharashtratourism.gov.in/districts/sindhudurg/",
  },
  palghar: {
    division: "Konkan Division",
    desc: "Beaches, tribal culture and hills.",
    link: "https://maharashtratourism.gov.in/districts/palghar/",
  },

  pune: {
    division: "Pune Division",
    desc: "Cultural and educational capital.",
    link: "https://maharashtratourism.gov.in/districts/pune/",
  },
  satara: {
    division: "Pune Division",
    desc: "Hill stations and Kaas Plateau.",
    link: "https://maharashtratourism.gov.in/districts/satara/",
  },
  sangli: {
    division: "Pune Division",
    desc: "Sugar belt and temples.",
    link: "https://maharashtratourism.gov.in/districts/sangli/",
  },
  kolhapur: {
    division: "Pune Division",
    desc: "Royal heritage and temples.",
    link: "https://maharashtratourism.gov.in/districts/kolhapur/",
  },
  solapur: {
    division: "Pune Division",
    desc: "Pilgrimage and textile city.",
    link: "https://maharashtratourism.gov.in/districts/solapur/",
  },

  nashik: {
    division: "Nashik Division",
    desc: "Wine capital and pilgrimage city.",
    link: "https://maharashtratourism.gov.in/districts/nashik/",
  },
  dhule: {
    division: "Nashik Division",
    desc: "Historic trade routes and hills.",
    link: "https://maharashtratourism.gov.in/districts/dhule/",
  },
  nandurbar: {
    division: "Nashik Division",
    desc: "Tribal culture and forests.",
    link: "https://maharashtratourism.gov.in/districts/nandurbar/",
  },
  jalgaon: {
    division: "Nashik Division",
    desc: "Banana capital and heritage.",
    link: "https://maharashtratourism.gov.in/districts/jalgaon/",
  },
  ahmednagar: {
    division: "Nashik Division",
    desc: "Forts and spiritual sites.",
    link: "https://maharashtratourism.gov.in/districts/ahmednagar/",
  },

  chhatrapati_sambhajinagar: {
    division: "Aurangabad Division",
    desc: "Ajanta and Ellora gateway.",
    link: "https://maharashtratourism.gov.in/districts/chhattrapati-sambhaji-nagar/",
  },
  jalna: {
    division: "Aurangabad Division",
    desc: "Historical and religious tourism.",
    link: "https://maharashtratourism.gov.in/districts/jalna/",
  },
  beed: {
    division: "Aurangabad Division",
    desc: "Temples and forts.",
    link: "https://maharashtratourism.gov.in/districts/beed/",
  },
  latur: {
    division: "Aurangabad Division",
    desc: "Historic temples and markets.",
    link: "https://maharashtratourism.gov.in/districts/latur/",
  },
  dharashiv: {
    division: "Aurangabad Division",
    desc: "Ancient caves and heritage.",
    link: "https://maharashtratourism.gov.in/districts/dharashiv/",
  },
  nanded: {
    division: "Aurangabad Division",
    desc: "Major Sikh pilgrimage center.",
    link: "https://maharashtratourism.gov.in/districts/nanded/",
  },
  hingoli: {
    division: "Aurangabad Division",
    desc: "Spiritual heritage region.",
    link: "https://maharashtratourism.gov.in/districts/hingoli/",
  },
  parbhani: {
    division: "Aurangabad Division",
    desc: "Historic temples and culture.",
    link: "https://maharashtratourism.gov.in/districts/parbhani/",
  },

  akola: {
    division: "Amravati Division",
    desc: "Historic and agricultural region.",
    link: "https://maharashtratourism.gov.in/districts/akola/",
  },
  amravati: {
    division: "Amravati Division",
    desc: "Wildlife and heritage.",
    link: "https://maharashtratourism.gov.in/districts/amravati/",
  },
  buldhana: {
    division: "Amravati Division",
    desc: "Lonar crater and spiritual tourism.",
    link: "https://maharashtratourism.gov.in/districts/buldhana/",
  },
  washim: {
    division: "Amravati Division",
    desc: "Ancient temples and traditions.",
    link: "https://maharashtratourism.gov.in/districts/washim/",
  },
  yavatmal: {
    division: "Amravati Division",
    desc: "Forests and tiger region.",
    link: "https://maharashtratourism.gov.in/districts/yavatmal/",
  },

  nagpur: {
    division: "Nagpur Division",
    desc: "Orange city and wildlife gateway.",
    link: "https://maharashtratourism.gov.in/districts/nagpur/",
  },
  wardha: {
    division: "Nagpur Division",
    desc: "Gandhian heritage.",
    link: "https://maharashtratourism.gov.in/districts/wardha/",
  },
  bhandara: {
    division: "Nagpur Division",
    desc: "Rice bowl of Maharashtra.",
    link: "https://maharashtratourism.gov.in/districts/bhandara/",
  },
  gondia: {
    division: "Nagpur Division",
    desc: "Forests and lakes.",
    link: "https://maharashtratourism.gov.in/districts/gondia/",
  },
  chandrapur: {
    division: "Nagpur Division",
    desc: "Coal and tiger reserves.",
    link: "https://maharashtratourism.gov.in/districts/chandrapur/",
  },
  gadchiroli: {
    division: "Nagpur Division",
    desc: "Dense forests and tribal heritage.",
    link: "https://maharashtratourism.gov.in/districts/gadchiroli/",
  },
};

const getDistrictInfo = (id) => {
  const data = districtData[id];

  return {
    id,
    title: id
      .replace(/_/g, " ")
      .replace(/\b\w/g, (letter) => letter.toUpperCase()),
    division: data?.division || "Maharashtra District",
    desc: data?.desc || "Tourism information coming soon.",
    link: data?.link || "#",
  };
};

function TripPlanner() {
  const svgObjectRef = useRef(null);
  const fullScreenSvgRef = useRef(null);

  const fullScreenMapAreaRef = useRef(null);
  const fullScreenCardRef = useRef(null);

  const [district, setDistrict] = useState(null);
  const [fullScreenDistrict, setFullScreenDistrict] = useState(null);

  const [isMapOpen, setIsMapOpen] = useState(false);

  const [
    fullScreenCardPosition,
    setFullScreenCardPosition,
  ] = useState({
    left: 20,
    top: 20,
  });

  const handleToolClick = (tool) => {
    alert(`${tool.title} will be available soon!`);
  };

  // =====================================================
  // OPEN FULLSCREEN MAP
  // =====================================================

  const handleMapLaunch = () => {
    setDistrict(null);
    setFullScreenDistrict(null);
    setIsMapOpen(true);

    document.body.style.overflow = "hidden";
  };

  // =====================================================
  // CLOSE FULLSCREEN MAP
  // =====================================================

  const handleCloseMap = () => {
    setIsMapOpen(false);
    setDistrict(null);
    setFullScreenDistrict(null);

    document.body.style.overflow = "";
  };

  // =====================================================
  // NORMAL MAP
  //
  // Hover = RIGHT SIDE INFO
  // Mouse leaves ENTIRE MAP AREA = RESET
  // NO FLOATING BOX
  // =====================================================

  useEffect(() => {
    const svgObject = svgObjectRef.current;

    if (!svgObject) return;

    let activePath = null;
    let cleanupFunctions = [];

    const setupNormalMap = () => {
      const svgDoc = svgObject.contentDocument;

      if (!svgDoc) return;

      // Remove previous listeners
      cleanupFunctions.forEach((cleanup) => cleanup());
      cleanupFunctions = [];

      const districts = svgDoc.querySelectorAll(
        'path[id]:not([id^="path"])'
      );

      districts.forEach((path) => {
        const originalFill =
          window.getComputedStyle(path).fill;

        path.dataset.original = originalFill;

        path.style.cursor = "pointer";
        path.style.transition = "all 0.25s ease";

        // =============================================
        // MOUSE ENTER
        // =============================================

        const handleMouseEnter = () => {
          // Reset previously active path
          if (
            activePath &&
            activePath !== path
          ) {
            activePath.style.fill =
              activePath.dataset.original;

            activePath.style.stroke = "";
            activePath.style.strokeWidth = "1";
            activePath.style.filter = "none";
          }

          activePath = path;

          // Get district information
          const info = getDistrictInfo(path.id);

          // Show district info on RIGHT SIDE
          setDistrict(info);

          // Highlight current district
          path.style.fill = "#f28c28";
          path.style.stroke = "#ffffff";
          path.style.strokeWidth = "2";
          path.style.filter =
            "drop-shadow(0 8px 20px rgba(242,140,40,.4))";
        };

        // =============================================
        // MOUSE LEAVE DISTRICT
        //
        // Do NOT reset here.
        // The map container handles the final reset.
        // This prevents the last hover from getting stuck
        // when moving between district paths.
        // =============================================

        const handleMouseLeave = () => {
          path.style.fill =
            path.dataset.original;

          path.style.stroke = "";
          path.style.strokeWidth = "1";
          path.style.filter = "none";
        };

        path.addEventListener(
          "mouseenter",
          handleMouseEnter
        );

        path.addEventListener(
          "mouseleave",
          handleMouseLeave
        );

        cleanupFunctions.push(() => {
          path.removeEventListener(
            "mouseenter",
            handleMouseEnter
          );

          path.removeEventListener(
            "mouseleave",
            handleMouseLeave
          );
        });
      });
    };

    // SVG load event
    svgObject.addEventListener(
      "load",
      setupNormalMap
    );

    // If SVG already loaded
    if (svgObject.contentDocument) {
      setupNormalMap();
    }

    return () => {
      svgObject.removeEventListener(
        "load",
        setupNormalMap
      );

      cleanupFunctions.forEach(
        (cleanup) => cleanup()
      );
    };
  }, []);

  // =====================================================
  // FULLSCREEN MAP
  //
  // Hover = FLOATING BOX
  // =====================================================

  useEffect(() => {
    if (!isMapOpen) return;

    const svgObject =
      fullScreenSvgRef.current;

    if (!svgObject) return;

    let activePath = null;
    let hideTimer = null;
    let cleanupFunctions = [];

    const setupFullScreenMap = () => {
      const svgDoc =
        svgObject.contentDocument;

      if (!svgDoc) return;

      cleanupFunctions.forEach(
        (cleanup) => cleanup()
      );

      cleanupFunctions = [];

      const districts =
        svgDoc.querySelectorAll(
          'path[id]:not([id^="path"])'
        );

      districts.forEach((path) => {
        const originalFill =
          window.getComputedStyle(path).fill;

        path.dataset.original =
          originalFill;

        path.style.cursor =
          "pointer";

        path.style.transition =
          "all 0.25s ease";

        // =============================================
        // MOUSE ENTER
        // =============================================

        const handleMouseEnter = () => {
          clearTimeout(hideTimer);

          if (
            activePath &&
            activePath !== path
          ) {
            activePath.style.fill =
              activePath.dataset.original;

            activePath.style.stroke = "";
            activePath.style.strokeWidth = "1";
            activePath.style.filter = "none";
          }

          activePath = path;

          const info =
            getDistrictInfo(path.id);

          setFullScreenDistrict(info);

          path.style.fill =
            "#f28c28";

          path.style.stroke =
            "#ffffff";

          path.style.strokeWidth =
            "2";

          path.style.filter =
            "drop-shadow(0 8px 20px rgba(242,140,40,.4))";
        };

        // =============================================
        // MOUSE MOVE
        // =============================================

        const handleMouseMove = (
          event
        ) => {
          const mapArea =
            fullScreenMapAreaRef.current;

          const card =
            fullScreenCardRef.current;

          if (
            !mapArea ||
            !card
          ) {
            return;
          }

          const bounds =
            mapArea.getBoundingClientRect();

          let x =
            event.clientX -
            bounds.left +
            25;

          let y =
            event.clientY -
            bounds.top -
            40;

          // Right boundary
          if (
            x +
              card.offsetWidth >
            bounds.width - 20
          ) {
            x =
              event.clientX -
              bounds.left -
              card.offsetWidth -
              25;
          }

          // Left boundary
          if (x < 20) {
            x = 20;
          }

          // Top boundary
          if (y < 20) {
            y = 20;
          }

          // Bottom boundary
          if (
            y +
              card.offsetHeight >
            bounds.height - 20
          ) {
            y =
              bounds.height -
              card.offsetHeight -
              20;
          }

          setFullScreenCardPosition({
            left: x,
            top: y,
          });
        };

        // =============================================
        // MOUSE LEAVE
        // =============================================

        const handleMouseLeave = () => {
          clearTimeout(hideTimer);

          hideTimer = setTimeout(() => {
            path.style.fill =
              path.dataset.original;

            path.style.stroke = "";
            path.style.strokeWidth = "1";
            path.style.filter = "none";

            setFullScreenDistrict(null);

            activePath = null;
          }, 80);
        };

        path.addEventListener(
          "mouseenter",
          handleMouseEnter
        );

        path.addEventListener(
          "mousemove",
          handleMouseMove
        );

        path.addEventListener(
          "mouseleave",
          handleMouseLeave
        );

        cleanupFunctions.push(() => {
          path.removeEventListener(
            "mouseenter",
            handleMouseEnter
          );

          path.removeEventListener(
            "mousemove",
            handleMouseMove
          );

          path.removeEventListener(
            "mouseleave",
            handleMouseLeave
          );
        });
      });
    };

    // SVG load
    svgObject.addEventListener(
      "load",
      setupFullScreenMap
    );

    // Already loaded
    if (svgObject.contentDocument) {
      setupFullScreenMap();
    }

    return () => {
      clearTimeout(hideTimer);

      svgObject.removeEventListener(
        "load",
        setupFullScreenMap
      );

      cleanupFunctions.forEach(
        (cleanup) => cleanup()
      );
    };
  }, [isMapOpen]);

  // =====================================================
  // ESC CLOSE
  // =====================================================

  useEffect(() => {
    const handleEscape = (event) => {
      if (
        event.key === "Escape" &&
        isMapOpen
      ) {
        handleCloseMap();
      }
    };

    window.addEventListener(
      "keydown",
      handleEscape
    );

    return () => {
      window.removeEventListener(
        "keydown",
        handleEscape
      );
    };
  }, [isMapOpen]);

  // =====================================================
  // CLEAN BODY SCROLL ON UNMOUNT
  // =====================================================

  useEffect(() => {
    return () => {
      document.body.style.overflow = "";
    };
  }, []);

  return (
    <section className="w-full bg-[#fffaf6] py-6 sm:py-8 md:py-10">

      <div className="w-full px-4 sm:px-8 md:px-12 lg:px-16">

        {/* SECTION TITLE */}

        <div className="flex flex-col sm:flex-row sm:items-center gap-1 sm:gap-2 mb-4 sm:mb-6 font-['Poppins',sans-serif]">

          <h2 className="m-0 text-sm sm:text-base font-bold text-[#9b5419] tracking-wide">
            PLAN YOUR TRIP
          </h2>

          <span className="text-xs sm:text-sm text-gray-600 font-medium">
            — USE OUR TOOLS TO PLAN BETTER
          </span>

        </div>

        {/* MAIN GRID */}

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-4 md:gap-6 items-stretch">

          {/* LEFT TOOLS */}

          <div className="p-3.5 sm:p-4 bg-[#fff1e7] border border-[#f4d5bf] rounded-2xl grid grid-cols-1 sm:grid-cols-2 gap-3 sm:gap-4 items-center">

            {tools.map((tool) => (
              <button
                key={tool.title}
                onClick={() =>
                  handleToolClick(tool)
                }
                className="w-full h-full min-h-[100px] sm:min-h-[115px] p-4 bg-white border border-[#f0dfd0] rounded-xl flex flex-col justify-center items-center text-center cursor-pointer transition-all duration-300 hover:-translate-y-1 hover:border-[#f97316] hover:shadow-md active:scale-95"
              >

                <div className="font-['Poppins',sans-serif]">

                  <h3 className="m-0 mb-1 text-sm sm:text-base font-bold text-[#222]">
                    {tool.title}
                  </h3>

                  <p className="m-0 text-xs sm:text-sm text-[#666]">
                    {tool.description}
                  </p>

                </div>

              </button>
            ))}

          </div>

          {/* NORMAL MAP CARD */}

          <div className="p-5 sm:p-6 md:p-8 bg-gradient-to-br from-[#fff8f0] to-[#ffede0] border border-[#f0dfd0] rounded-2xl flex flex-col lg:flex-row gap-6 items-center">

            {/* NORMAL MAP */}

            <div
              className="relative w-full lg:w-1/2 h-[320px] sm:h-[360px] overflow-hidden flex items-center justify-center bg-transparent rounded-xl"
              onMouseLeave={() => {
                // IMPORTANT:
                // Reset right-side district info
                // when mouse leaves entire map area
                setDistrict(null);
              }}
            >

              <object
                ref={svgObjectRef}
                data={maharashtraMap}
                type="image/svg+xml"
                className="w-full h-full object-contain pointer-events-auto"
                aria-label="Interactive map of Maharashtra"
              />

            </div>

            {/* RIGHT SIDE INFO */}

            <div className="w-full lg:w-1/2 font-['Poppins',sans-serif] flex flex-col items-center lg:items-start text-center lg:text-left">

              <h2 className="m-0 mb-2 text-xl sm:text-2xl md:text-[25px] font-bold text-[#222] leading-tight">

                {district
                  ? district.title
                  : "Explore Maharashtra"}

              </h2>

              <p className="m-0 mb-2 text-xs sm:text-sm font-medium text-[#555]">

                {district
                  ? district.division
                  : "3D interactive map"}

              </p>

              <span className="mb-4 text-xs sm:text-sm text-[#666] leading-relaxed">

                {district ? (
                  district.desc
                ) : (
                  <>
                    Hover a destination to
                    <br className="hidden sm:inline" />
                    explore highlights
                  </>
                )}

              </span>

              {/* LAUNCH MAP */}

              <button
                onClick={handleMapLaunch}
                type="button"
                className="px-5 py-2.5 bg-[#f97316] hover:bg-[#ea580c] text-white text-xs sm:text-sm font-semibold rounded-lg border-none cursor-pointer transition-colors duration-200 active:scale-95 shadow-sm"
              >
                Launch map
              </button>

            </div>

          </div>

        </div>

      </div>

      {/* =====================================================
          FULLSCREEN MAP
      ===================================================== */}

      {isMapOpen && (

        <div className="fixed inset-0 z-[99999] bg-white flex flex-col">

          {/* HEADER */}

          <div className="flex-shrink-0 h-[70px] px-5 sm:px-8 flex items-center justify-between bg-white border-b border-slate-200 shadow-sm">

            <div>

              <h2 className="m-0 text-xl sm:text-2xl font-bold text-slate-900">
                Explore Maharashtra
              </h2>

              <p className="m-0 mt-1 text-xs sm:text-sm text-slate-500">
                Hover over a district to explore tourism highlights
              </p>

            </div>

            {/* CLOSE */}

            <button
              onClick={handleCloseMap}
              type="button"
              className="w-10 h-10 flex items-center justify-center rounded-full bg-slate-100 hover:bg-orange-100 text-slate-700 hover:text-orange-600 text-2xl font-medium transition-all duration-200 border-none cursor-pointer"
              aria-label="Close map"
            >
              ×
            </button>

          </div>

          {/* FULLSCREEN MAP AREA */}

          <div
            ref={fullScreenMapAreaRef}
            className="relative flex-1 overflow-hidden bg-[#fffaf6]"
          >

            {/* MAP */}

            <div className="absolute inset-0 flex items-center justify-center p-4 sm:p-8 md:p-12">

              <object
                ref={fullScreenSvgRef}
                data={maharashtraMap}
                type="image/svg+xml"
                className="w-full h-full object-contain pointer-events-auto"
                aria-label="Full screen interactive map of Maharashtra"
              />

            </div>

            {/* FLOATING BOX */}

            {fullScreenDistrict && (

              <div
                ref={fullScreenCardRef}
                className="absolute z-[999999] w-[280px] p-4 bg-white border border-slate-200 rounded-2xl shadow-2xl pointer-events-none"
                style={{
                  left: `${fullScreenCardPosition.left}px`,
                  top: `${fullScreenCardPosition.top}px`,
                }}
              >

                <div className="flex items-center gap-3 mb-3">

                  <div className="w-11 h-11 bg-orange-50 rounded-xl flex items-center justify-center text-xl">
                    📍
                  </div>

                  <div>

                    <h3 className="m-0 text-lg font-semibold text-slate-900 capitalize">
                      {fullScreenDistrict.title}
                    </h3>

                    <span className="text-xs text-slate-500">
                      {fullScreenDistrict.division}
                    </span>

                  </div>

                </div>

                <p className="m-0 mb-4 text-sm leading-relaxed text-slate-600">
                  {fullScreenDistrict.desc}
                </p>

                <a
                  href={
                    fullScreenDistrict.link
                  }
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-full flex items-center justify-between px-4 py-3 bg-orange-50 rounded-xl font-semibold text-orange-600 hover:bg-orange-100 transition-colors no-underline"
                >

                  <span>
                    View District
                  </span>

                  <span>
                    →
                  </span>

                </a>

              </div>

            )}

          </div>

        </div>

      )}

    </section>
  );
}

export default TripPlanner;