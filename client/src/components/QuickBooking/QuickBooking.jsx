import BookingCard from "./BookingCard";

import booking1 from "../../assets/images/Booking Icons1.png";
import booking2 from "../../assets/images/Booking Icons2.png";
import booking3 from "../../assets/images/Booking Icons3.png";
import booking4 from "../../assets/images/Booking Icons4.png";
import booking5 from "../../assets/images/Booking Icons5.png";

function QuickBooking() {
  const services = [
    {
      image: booking1,
      title: "MTDC Hotels",
      description: "Book comfortable stays across Maharashtra",
    },
    {
      image: booking2,
      title: "Trains & Sightseeing",
      description: "Book trains, buses & sightseeing tours",
    },
    {
      image: booking3,
      title: "Permits & Tickets",
      description: "Fort permits, attractions & entry tickets",
    },
    {
      image: booking4,
      title: "Tour Packages",
      description: "MTDC & approved packages",
    },
    {
      image: booking5,
      title: "Trip Planner",
      description: "Build your perfect itinerary",
    },
  ];

  return (
    <section className="w-full bg-white py-6 md:py-8">
      {/* Header & Navbar सोबत तंतोतंत जुळणारे Container */}
      <div className="w-full px-4 sm:px-8 md:px-12 lg:px-16">
        
        {/* Title Section */}
        <div className="flex flex-col sm:flex-row sm:items-center gap-1 sm:gap-2 mb-4 md:mb-6 font-['Poppins',sans-serif]">
          <h2 className="m-0 text-base sm:text-lg font-bold text-[#9b5419] tracking-wide">
            BOOKING / QUICK TRIP
          </h2>
          <span className="text-xs sm:text-sm text-gray-600 font-medium">
            — Book experiences, lodges, permits & more
          </span>
        </div>

        {/* Responsive Grid: Desktop (5 Cards), Tablet (3/2 Cards), Mobile (1 Card) */}
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 xl:grid-cols-5 gap-3 lg:gap-4">
          {services.map((service, index) => (
            <BookingCard
              key={index}
              image={service.image}
              title={service.title}
              description={service.description}
            />
          ))}
        </div>

      </div>
    </section>
  );
}

export default QuickBooking;