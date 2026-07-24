import { useState } from "react";
import { useNavigate } from "react-router-dom";
import heroImage from "../../assets/images/Hero Banner.png";
import { FiSearch } from "react-icons/fi";

const Hero = () => {
  const navigate = useNavigate();

  const [destination, setDestination] = useState("");
  const [loading, setLoading] = useState(false);

  const handlePlanMyTrip = async () => {
    const searchDestination = destination.trim();

    if (!searchDestination) {
      alert("Please enter a destination");
      return;
    }

    try {
      setLoading(true);

      const response = await fetch(
        `${import.meta.env.VITE_API_URL}/api/plan-trip`,
        {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
          },
          body: JSON.stringify({
            destination: searchDestination,
            days: 3,
            budget: "Moderate",
            travellers: "Couple",
          }),
        }
      );

      const result = await response.json();

      if (!result.success) {
        throw new Error(
          result.message ||
            "Failed to generate trip plan"
        );
      }

      // Save AI generated trip plan
      sessionStorage.setItem(
        "aiTripPlan",
        JSON.stringify(result.data)
      );

      // Save destination
      sessionStorage.setItem(
        "tripDestination",
        searchDestination
      );

      // Navigate to AI Trip Planner page
      navigate("/ai-trip-planner");

    } catch (error) {
      console.error(
        "Trip Planning Error:",
        error
      );

      alert(
        "Unable to create your trip plan. Please try again."
      );

    } finally {
      setLoading(false);
    }
  };

  // Press Enter to generate trip
  const handleKeyDown = (event) => {
    if (event.key === "Enter") {
      handlePlanMyTrip();
    }
  };

  return (
    /* Main Hero Container with Full Width */
    <section
      className="relative w-full min-h-[600px] md:h-[700px] bg-cover bg-center bg-no-repeat overflow-hidden flex items-center justify-center py-10 md:py-0"
      style={{
        backgroundImage: `url(${heroImage})`,
      }}
    >

      {/* Background Overlay */}
      <div
        className="absolute inset-0 z-0"
        style={{
          background: `
            linear-gradient(
              90deg,
              rgba(10, 18, 28, 0.55) 0%,
              rgba(10, 18, 28, 0.35) 50%,
              rgba(10, 18, 28, 0.20) 100%
            ),
            linear-gradient(
              180deg,
              rgba(255, 180, 60, 0.05),
              rgba(0, 0, 0, 0.30)
            )
          `,
        }}
      />


      {/* Hero Content Wrapper */}
      <div className="relative z-10 w-full max-w-6xl mx-auto px-4 sm:px-6 flex flex-col justify-center items-center text-center">


        {/* Sub-tagline */}
        <span className="font-['Poppins',sans-serif] text-[13px] sm:text-[15px] md:text-[17px] tracking-[4px] sm:tracking-[8px] text-white/90 font-semibold mb-3 sm:mb-4">
          DISCOVER THE
        </span>


        {/* Main Title */}
        <h1 className="m-0 font-['Playfair_Display',serif] text-[36px] sm:text-[56px] md:text-[80px] lg:text-[96px] leading-tight font-bold text-white">
          Soul of <span className="text-white">Maharashtra</span>
        </h1>


        {/* Categories / Subtitle Badges */}
        <div className="mt-4 sm:mt-6 flex items-center justify-center flex-wrap gap-2 sm:gap-4 text-white font-['Poppins',sans-serif] text-[14px] sm:text-[18px] md:text-[20px] font-medium">

          <span className="flex items-center gap-2 sm:gap-4 after:content-['•'] after:text-[#FFD166]">
            Forts
          </span>

          <span className="flex items-center gap-2 sm:gap-4 after:content-['•'] after:text-[#FFD166]">
            Beaches
          </span>

          <span className="flex items-center gap-2 sm:gap-4 after:content-['•'] after:text-[#FFD166]">
            Culture
          </span>

          <span className="flex items-center gap-2 sm:gap-4 after:content-['•'] after:text-[#FFD166]">
            Wildlife
          </span>

          <span>
            Pilgrimages
          </span>

        </div>


        {/* =====================================================
            AI TRIP PLANNER SEARCH BAR
        ===================================================== */}

        <div className="mt-8 sm:mt-10 w-full max-w-[760px] h-auto sm:h-[68px] bg-white/95 backdrop-blur-md rounded-2xl sm:rounded-full flex flex-col sm:flex-row items-center p-2 shadow-2xl gap-2 sm:gap-0">


          {/* Input Area */}

          <div className="flex items-center gap-3 px-4 w-full h-[48px] sm:h-full">

            <FiSearch className="text-[20px] sm:text-[22px] text-[#f97316] shrink-0" />

            <input
              type="text"
              value={destination}
              onChange={(e) =>
                setDestination(e.target.value)
              }
              onKeyDown={handleKeyDown}
              disabled={loading}
              placeholder="Where do you want to go?"
              className="w-full border-none outline-none bg-transparent text-[14px] sm:text-[16px] font-['Poppins',sans-serif] disabled:opacity-60"
            />

          </div>


          {/* Action Button */}

          <button
            type="button"
            onClick={handlePlanMyTrip}
            disabled={loading}
            className="w-full sm:w-[190px] h-[48px] sm:h-[52px] border-none rounded-xl sm:rounded-full font-['Poppins',sans-serif] text-[15px] sm:text-[16px] font-semibold text-white bg-gradient-to-r from-[#FF8A00] via-[#F97316] to-[#EA580C] transition-all duration-300 hover:shadow-lg shrink-0 cursor-pointer disabled:opacity-70 disabled:cursor-not-allowed flex items-center justify-center"
          >

            {loading ? (
              <div className="flex items-center gap-2">

                <span className="w-4 h-4 border-2 border-white border-t-transparent rounded-full animate-spin" />

                <span>
                  Planning...
                </span>

              </div>
            ) : (
              "Plan My Trip"
            )}

          </button>

        </div>


        {/* =====================================================
            QUICK TAG CHIPS
        ===================================================== */}

        <div className="mt-6 sm:mt-8 flex justify-center gap-2 sm:gap-3 flex-wrap">

          <button
            type="button"
            onClick={() =>
              setDestination("Weekend Getaways")
            }
            className="px-4 sm:px-5 py-2 rounded-full bg-white/90 backdrop-blur-sm font-['Poppins',sans-serif] text-[12px] sm:text-[14px] font-medium text-gray-800 transition-all duration-300 hover:bg-[#F97316] hover:text-white cursor-pointer border-none"
          >
            Weekend Getaways
          </button>


          <button
            type="button"
            onClick={() =>
              setDestination("Pune")
            }
            className="px-4 sm:px-5 py-2 rounded-full bg-white/90 backdrop-blur-sm font-['Poppins',sans-serif] text-[12px] sm:text-[14px] font-medium text-gray-800 transition-all duration-300 hover:bg-[#F97316] hover:text-white cursor-pointer border-none"
          >
            Pune Diaries
          </button>


          <button
            type="button"
            onClick={() =>
              setDestination("Tadka Trails")
            }
            className="px-4 sm:px-5 py-2 rounded-full bg-white/90 backdrop-blur-sm font-['Poppins',sans-serif] text-[12px] sm:text-[14px] font-medium text-gray-800 transition-all duration-300 hover:bg-[#F97316] hover:text-white cursor-pointer border-none"
          >
            Tadka Trails
          </button>


          <button
            type="button"
            onClick={() =>
              setDestination("Konkan Beaches")
            }
            className="px-4 sm:px-5 py-2 rounded-full bg-white/90 backdrop-blur-sm font-['Poppins',sans-serif] text-[12px] sm:text-[14px] font-medium text-gray-800 transition-all duration-300 hover:bg-[#F97316] hover:text-white cursor-pointer border-none"
          >
            Konkan Beaches
          </button>


          <button
            type="button"
            onClick={() =>
              setDestination("Sahyadri Treks")
            }
            className="px-4 sm:px-5 py-2 rounded-full bg-white/90 backdrop-blur-sm font-['Poppins',sans-serif] text-[12px] sm:text-[14px] font-medium text-gray-800 transition-all duration-300 hover:bg-[#F97316] hover:text-white cursor-pointer border-none"
          >
            Sahyadri Treks
          </button>

        </div>

      </div>

    </section>
  );
};

export default Hero;