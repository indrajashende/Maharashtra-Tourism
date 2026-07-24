import { useState } from "react";

import ganeshFestival from "../../assets/images/ganeshfestival.png";
import elephantaFestival from "../../assets/images/elephntafestival.png";
import diwali from "../../assets/images/diwali.png";
import gudhiPadva from "../../assets/images/gudhipadva.png";


// =====================================================
// FEATURED EVENTS
// =====================================================

const events = [
  {
    date: "16",
    month: "JUN",
    title: "Ganesh Festival",
    location: "Pune, Mumbai",
    description: "Devotion. Celebration. Together.",
    image: ganeshFestival,
  },
  {
    date: "10",
    month: "NOV",
    title: "Elephanta Festival",
    location: "Mumbai",
    description: "Music. Dance. Culture.",
    image: elephantaFestival,
  },
  {
    date: "22",
    month: "DEC",
    title: "Konkan Beach Festival",
    location: "Konkan Coast",
    description: "Beach fun, food & adventure.",
    image: diwali,
  },
  {
    date: "15",
    month: "JAN",
    title: "Shivneri Mahotsav",
    location: "Junnar, Pune",
    description: "History. Heritage. Pride.",
    image: gudhiPadva,
  },
];


// =====================================================
// MAHARASHTRA EVENTS & FESTIVALS - 2026
// =====================================================

const calendarEvents = [

  // ================= JANUARY =================

  {
    date: 14,
    month: 0,
    title: "Makar Sankranti",
    location: "Maharashtra",
    description:
      "Celebrated with kite flying, tilgul exchange and the traditional Maharashtrian haldi-kumkum ceremony.",
  },

  {
    date: 23,
    month: 0,
    title: "Vasant Panchami",
    location: "Maharashtra",
    description:
      "The arrival of spring is celebrated by worshipping Goddess Saraswati, the deity of knowledge and learning.",
  },

  {
    date: 26,
    month: 0,
    title: "Republic Day",
    location: "Maharashtra",
    description:
      "A national celebration marked by flag hoisting ceremonies, parades and cultural programmes across Maharashtra.",
  },


  // ================= FEBRUARY =================

  {
    date: 1,
    month: 1,
    title: "Magha Purnima",
    location: "Maharashtra",
    description:
      "A significant full moon day observed with traditional religious rituals and spiritual observances.",
  },

  {
    date: 15,
    month: 1,
    title: "Mahashivratri",
    location: "Maharashtra",
    description:
      "A major festival dedicated to Lord Shiva, observed with fasting, night-long prayers and temple celebrations.",
  },

  {
    date: 19,
    month: 1,
    title: "Chhatrapati Shivaji Maharaj Jayanti",
    location: "Maharashtra",
    description:
      "A statewide celebration honouring Chhatrapati Shivaji Maharaj through processions, cultural programmes and historical tributes.",
  },

  {
    date: 20,
    month: 1,
    title: "Experience Palghar",
    location: "Palghar",
    description:
      "A cultural tourism event showcasing tribal arts, crafts, folk music, dance and traditions of the Palghar region.",
  },


  // ================= MARCH =================

  {
    date: 3,
    month: 2,
    title: "Holi / Dhulivandan",
    location: "Maharashtra",
    description:
      "The festival of colours is celebrated across Maharashtra with vibrant cultural celebrations and community gatherings.",
  },

  {
    date: 19,
    month: 2,
    title: "Gudi Padwa",
    location: "Maharashtra",
    description:
      "The Marathi New Year is celebrated with Gudi decorations, traditional rituals and cultural festivities.",
  },

  {
    date: 26,
    month: 2,
    title: "Ram Navami",
    location: "Maharashtra",
    description:
      "Celebrated with prayers, religious ceremonies and cultural programmes at temples across Maharashtra.",
  },

  {
    date: 31,
    month: 2,
    title: "Mahavir Jayanti",
    location: "Maharashtra",
    description:
      "A significant Jain festival celebrated with prayers, religious ceremonies and community gatherings.",
  },


  // ================= APRIL =================

  {
    date: 2,
    month: 3,
    title: "Koyna Daulat Dongri Festival",
    location: "Patan, Satara",
    description:
      "A regional cultural festival showcasing local heritage, traditions, folk culture and the unique identity of the Koyna region.",
  },

  {
    date: 3,
    month: 3,
    title: "Hanuman Jayanti",
    location: "Maharashtra",
    description:
      "Devotees across Maharashtra celebrate Hanuman Jayanti with prayers, religious rituals and temple festivities.",
  },

  {
    date: 14,
    month: 3,
    title: "Dr. Babasaheb Ambedkar Jayanti",
    location: "Maharashtra",
    description:
      "A major statewide commemoration marking the birth anniversary of Dr. Babasaheb Ambedkar, with large gatherings and cultural programmes.",
  },

  {
    date: 19,
    month: 3,
    title: "Akshaya Tritiya",
    location: "Maharashtra",
    description:
      "An auspicious day traditionally associated with new beginnings, important purchases and starting new ventures.",
  },


  // ================= MAY =================

  {
    date: 1,
    month: 4,
    title: "Maharashtra Day",
    location: "Maharashtra",
    description:
      "Maharashtra Day commemorates the formation of the state with official ceremonies, parades and cultural programmes.",
  },

  {
    date: 1,
    month: 4,
    title: "Buddha Purnima",
    location: "Maharashtra",
    description:
      "A sacred day commemorating the birth, enlightenment and passing of Gautama Buddha.",
  },

  {
    date: 16,
    month: 4,
    title: "Vat Savitri Vrat & Shani Jayanti",
    location: "Maharashtra",
    description:
      "A traditional observance where women pray for the well-being and long life of their husbands.",
  },

  {
    date: 25,
    month: 4,
    title: "Ganga Dussehra",
    location: "Maharashtra",
    description:
      "Observed with traditional prayers and spiritual rituals near rivers and sacred water bodies.",
  },

  {
    date: 15,
    month: 4,
    title: "Fireflies Festival Season",
    location: "Bhandardara • Rajmachi • Karjat",
    description:
      "The seasonal Kajwa Mahotsav brings visitors to the Sahyadri region for night camping and firefly-watching experiences.",
  },


  // ================= JUNE =================

  {
    date: 16,
    month: 5,
    title: "Ganesh Festival",
    location: "Pune • Mumbai",
    description:
      "Maharashtra's iconic Ganesh celebrations bring together devotion, art, culture and grand community celebrations.",
  },

  {
    date: 21,
    month: 5,
    title: "International Yoga Day",
    location: "Mumbai • Pune • Maharashtra",
    description:
      "Public yoga demonstrations and wellness sessions are organised across cities and communities in Maharashtra.",
  },

  {
    date: 29,
    month: 5,
    title: "Vat Purnima",
    location: "Maharashtra",
    description:
      "A major Maharashtrian observance where married women pray for the well-being and long life of their husbands.",
  },

  {
    date: 15,
    month: 5,
    title: "Fireflies Festival Season",
    location: "Western Ghats",
    description:
      "Fireflies festivals continue across Rajmachi, Bhandardara, Prabalmachi and Purushwadi during the pre-monsoon season.",
  },


  // ================= JULY =================

  {
    date: 25,
    month: 6,
    title: "Abhang Wari",
    location: "Pune",
    description:
      "A devotional musical celebration inspired by Maharashtra's rich Warkari and Sant tradition.",
  },

  {
    date: 26,
    month: 6,
    title: "Ashadhi Ekadashi Festivities",
    location: "Pandharpur • Maharashtra",
    description:
      "One of Maharashtra's most important spiritual celebrations, associated with the Warkari tradition and the Pandharpur Wari.",
  },

  {
    date: 26,
    month: 6,
    title: "Abhangvarsha Santvani",
    location: "Mumbai",
    description:
      "A devotional musical celebration featuring traditional Abhang and Santvani performances.",
  },


  // ================= AUGUST =================

  {
    date: 15,
    month: 7,
    title: "Independence Day",
    location: "Maharashtra",
    description:
      "National flag-hoisting ceremonies, cultural programmes and patriotic celebrations take place across Maharashtra.",
  },

  {
    date: 15,
    month: 7,
    title: "Parsi New Year",
    location: "Mumbai • Maharashtra",
    description:
      "Navroz is celebrated by the Parsi community with traditional gatherings and cultural celebrations.",
  },

  {
    date: 17,
    month: 7,
    title: "Nag Panchami",
    location: "Maharashtra",
    description:
      "A traditional festival dedicated to the worship of serpents, observed with rituals and prayers.",
  },

  {
    date: 26,
    month: 7,
    title: "Id-E-Milad",
    location: "Maharashtra",
    description:
      "Observed with prayers, community gatherings and religious programmes across the state.",
  },

  {
    date: 28,
    month: 7,
    title: "Narali Purnima",
    location: "Konkan Coast",
    description:
      "The Koli community traditionally offers coconuts to the sea, marking the beginning of the fishing season.",
  },

  {
    date: 28,
    month: 7,
    title: "Raksha Bandhan",
    location: "Maharashtra",
    description:
      "A celebration of the bond between brothers and sisters, observed across Maharashtra.",
  },


  // ================= SEPTEMBER =================

  {
    date: 4,
    month: 8,
    title: "Krishna Janmashtami",
    location: "Maharashtra",
    description:
      "Lord Krishna's birth is celebrated with devotional programmes, temple celebrations and Dahi Handi events.",
  },

  {
    date: 5,
    month: 8,
    title: "Hrishikesh Ranade Live in Concert",
    location: "Nashik",
    description:
      "A live musical celebration marking 25 years of playback singing.",
  },

  {
    date: 11,
    month: 8,
    title: "Bollywood Hits Then & Now",
    location: "Mumbai",
    description:
      "A live musical journey celebrating iconic Bollywood songs from different generations.",
  },

  {
    date: 14,
    month: 8,
    title: "Ganesh Chaturthi",
    location: "Maharashtra",
    description:
      "Maharashtra's grandest festival begins with the installation of Lord Ganesha idols in homes and public pandals.",
  },

  {
    date: 22,
    month: 8,
    title: "Parivartini Ekadashi",
    location: "Maharashtra",
    description:
      "An important fasting day observed with devotion and traditional religious practices.",
  },

  {
    date: 25,
    month: 8,
    title: "Anant Chaturdashi / Ganesh Visarjan",
    location: "Maharashtra",
    description:
      "The grand conclusion of Ganeshotsav, marked by processions and the immersion of Ganesha idols.",
  },

  {
    date: 26,
    month: 8,
    title: "The Unforgettable Laxmikant-Pyarelal",
    location: "Navi Mumbai",
    description:
      "A musical tribute featuring performances celebrating the legendary Laxmikant-Pyarelal music legacy.",
  },


  // ================= OCTOBER =================

  {
    date: 2,
    month: 9,
    title: "Mahatma Gandhi Jayanti",
    location: "Maharashtra",
    description:
      "A national day of remembrance marked by prayer services, community programmes and tributes.",
  },

  {
    date: 20,
    month: 9,
    title: "Dussehra / Vijayadashami",
    location: "Maharashtra",
    description:
      "The victory of good over evil is celebrated with traditional rituals, Ayudha Puja and the exchange of auspicious Aapta leaves.",
  },

  {
    date: 25,
    month: 9,
    title: "Sharad Purnima / Kojagiri Purnima",
    location: "Maharashtra",
    description:
      "Families gather under the moonlight and celebrate Kojagiri with traditional masala milk and cultural observances.",
  },

  {
    date: 29,
    month: 9,
    title: "Karwa Chauth",
    location: "Maharashtra",
    description:
      "A traditional fasting observance celebrated by married women for the well-being and longevity of their spouses.",
  },


  // ================= NOVEMBER =================

  {
    date: 8,
    month: 10,
    title: "Diwali / Laxmi Pujan",
    location: "Maharashtra",
    description:
      "The festival of lights is celebrated with lamps, decorations, family gatherings and prayers to Goddess Lakshmi.",
  },

  {
    date: 10,
    month: 10,
    title: "Bali Pratipada / Diwali Padwa",
    location: "Maharashtra",
    description:
      "A significant Maharashtrian celebration marking Diwali Padwa and the beginning of a new traditional year.",
  },

  {
    date: 24,
    month: 10,
    title: "Guru Nanak Jayanti",
    location: "Maharashtra",
    description:
      "Celebrated with prayers, devotional singing, community gatherings and processions at Gurudwaras.",
  },


  // ================= DECEMBER =================

  {
    date: 16,
    month: 11,
    title: "Dhanu Sankranti",
    location: "Maharashtra",
    description:
      "Marks the transition of the Sun into Sagittarius and is observed with traditional regional rituals.",
  },

  {
    date: 20,
    month: 11,
    title: "Geeta Jayanti",
    location: "Maharashtra",
    description:
      "Commemorates the day on which Lord Krishna delivered the Bhagavad Gita to Arjuna.",
  },

  {
    date: 23,
    month: 11,
    title: "Margashirsha Purnima",
    location: "Maharashtra",
    description:
      "A sacred full moon observance marked by prayers and traditional religious practices.",
  },

  {
    date: 25,
    month: 11,
    title: "Christmas Day",
    location: "Mumbai • Pune • Maharashtra",
    description:
      "Christmas is celebrated with midnight masses, festive decorations, community gatherings and cultural celebrations.",
  },

];


// =====================================================
// MONTH NAMES
// =====================================================

const monthNames = [
  "January",
  "February",
  "March",
  "April",
  "May",
  "June",
  "July",
  "August",
  "September",
  "October",
  "November",
  "December",
];


// =====================================================
// EVENT DETAIL
// =====================================================

function EventDetail({ event, onClose }) {

  if (!event) return null;

  return (

    <div className="mb-6 rounded-2xl border border-[#f0dfd0] bg-[#fffaf6] p-5 shadow-sm sm:p-6">

      <div className="relative">

        <button
          onClick={onClose}
          className="absolute right-0 top-0 text-lg text-[#999] transition hover:text-[#f97316]"
        >
          ×
        </button>


        <p className="m-0 pr-8 text-xs font-semibold uppercase tracking-wide text-[#f97316]">

          {event.date} {monthNames[event.month]} 2026

        </p>


        <h3 className="mt-1 pr-8 font-['Playfair_Display',serif] text-2xl font-bold text-[#222]">

          {event.title}

        </h3>


        <p className="mt-2 text-sm text-[#777]">

          📍 {event.location}

        </p>


        <p className="mt-4 max-w-3xl text-sm leading-6 text-[#666]">

          {event.description}

        </p>

      </div>

    </div>

  );

}


// =====================================================
// CALENDAR MODAL
// =====================================================

function EventCalendar({ onClose }) {

  const [selectedEvent, setSelectedEvent] = useState(null);

  return (

    <div
      className="fixed inset-0 z-[100] flex items-center justify-center bg-black/50 px-3 py-4 sm:px-5"
      onClick={onClose}
    >

      <div
        className="relative max-h-[94vh] w-full max-w-6xl overflow-y-auto rounded-2xl bg-white p-5 shadow-2xl sm:p-8"
        onClick={(e) => e.stopPropagation()}
      >

        {/* CLOSE */}

        <button
          onClick={onClose}
          className="absolute right-4 top-4 z-50 flex h-9 w-9 items-center justify-center rounded-full bg-[#fff1e8] text-xl font-bold text-[#f97316] transition hover:bg-[#f97316] hover:text-white"
        >
          ×
        </button>


        {/* HEADER */}

        <div className="mb-7 text-center">

          <h2 className="font-['Playfair_Display',serif] text-3xl font-bold text-[#222] sm:text-4xl">

            Events <span className="text-[#f97316]">&</span> Festivals

          </h2>

          <p className="mt-1 text-sm text-[#777]">

            Maharashtra Events Calendar 2026

          </p>

        </div>


        {/* SELECTED EVENT DETAIL */}

        {selectedEvent && (

          <EventDetail
            event={selectedEvent}
            onClose={() => setSelectedEvent(null)}
          />

        )}


        {/* MONTH GRID */}

        <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">

          {monthNames.map((monthName, monthIndex) => {

            const firstDay = new Date(
              2026,
              monthIndex,
              1
            ).getDay();


            const totalDays = new Date(
              2026,
              monthIndex + 1,
              0
            ).getDate();


            const monthEvents = calendarEvents.filter(
              (event) => event.month === monthIndex
            );


            return (

              <div
                key={monthName}
                className="rounded-xl border border-[#f0dfd0] bg-white p-3 shadow-sm transition hover:shadow-md"
              >

                {/* MONTH TITLE */}

                <h3 className="mb-3 text-center text-base font-bold text-[#222]">

                  {monthName} 2026

                </h3>


                {/* WEEK DAYS */}

                <div className="mb-2 grid grid-cols-7 text-center">

                  {["S", "M", "T", "W", "T", "F", "S"].map(
                    (day, index) => (

                      <span
                        key={index}
                        className="text-[10px] font-bold text-[#f97316]"
                      >

                        {day}

                      </span>

                    )
                  )}

                </div>


                {/* DATES */}

                <div className="grid grid-cols-7 gap-1">

                  {Array.from({
                    length: firstDay,
                  }).map((_, index) => (

                    <div
                      key={`empty-${index}`}
                    />

                  ))}


                  {Array.from({
                    length: totalDays,
                  }).map((_, index) => {

                    const day = index + 1;


                    const dayEvents = monthEvents.filter(
                      (event) => event.date === day
                    );


                    const hasEvent = dayEvents.length > 0;


                    return (

                      <button
                        key={day}
                        onClick={() => {

                          if (hasEvent) {

                            setSelectedEvent(dayEvents[0]);

                          }

                        }}
                        className={`relative flex min-h-[34px] items-center justify-center rounded-md text-xs font-medium transition-all duration-200 ${
                          hasEvent
                            ? "cursor-pointer bg-[#fff1e8] font-bold text-[#f97316] hover:bg-[#f97316] hover:text-white"
                            : "text-[#555] hover:bg-gray-100"
                        }`}
                      >

                        {day}


                        {hasEvent && (

                          <span className="absolute bottom-1 h-1 w-1 rounded-full bg-[#f97316]" />

                        )}

                      </button>

                    );

                  })}

                </div>


                {/* EVENT LIST */}

                {monthEvents.length > 0 && (

                  <div className="mt-3 border-t border-[#f0dfd0] pt-2">

                    {monthEvents.map((event, index) => (

                      <button
                        key={`${event.date}-${event.title}-${index}`}
                        onClick={() => setSelectedEvent(event)}
                        className="mb-2 flex w-full items-start gap-2 text-left transition hover:translate-x-1"
                      >

                        <span className="mt-1 h-2 w-2 shrink-0 rounded-full bg-[#f97316]" />


                        <div>

                          <p className="m-0 text-[10px] font-bold text-[#222]">

                            {event.date} - {event.title}

                          </p>


                          <p className="m-0 text-[9px] text-[#777]">

                            {event.location}

                          </p>

                        </div>

                      </button>

                    ))}

                  </div>

                )}

              </div>

            );

          })}

        </div>

      </div>

    </div>

  );

}


// =====================================================
// MAIN COMPONENT
// =====================================================

function EventsFestivals() {

  const [showCalendar, setShowCalendar] = useState(false);


  return (

    <>

      <section className="w-full bg-white py-5 sm:py-8 md:py-10">

        <div className="w-full px-4 sm:px-8 md:px-12 lg:px-16">


          {/* HEADER */}

          <div className="relative mb-5 flex items-center justify-center text-center sm:mb-7">

            <h2 className="m-0 font-['Playfair_Display',serif] text-2xl font-bold text-[#222] sm:text-3xl md:text-4xl lg:text-[42px]">

              Events <span className="mx-1 text-[#f97316]">&</span> Festivals

            </h2>


            {/* VIEW ALL */}

            <button
              onClick={() => setShowCalendar(true)}
              className="absolute right-0 hidden items-center gap-1 rounded-full border border-[#f0dfd0] bg-white px-4 py-2 text-[11px] font-semibold text-[#f97316] shadow-sm transition-all duration-300 hover:bg-[#f97316] hover:text-white hover:shadow-md sm:flex"
            >

              View All

              <span>→</span>

            </button>

          </div>


          {/* MOBILE VIEW ALL */}

          <div className="mb-5 flex justify-center sm:hidden">

            <button
              onClick={() => setShowCalendar(true)}
              className="flex items-center gap-1 rounded-full border border-[#f0dfd0] bg-white px-4 py-2 text-[10px] font-semibold text-[#f97316] shadow-sm"
            >

              View All Events →

            </button>

          </div>


          {/* FEATURED EVENTS */}

          <div className="grid grid-cols-1 gap-3.5 sm:grid-cols-2 sm:gap-4 lg:grid-cols-4">

            {events.map((event) => (

              <div
                key={event.title}
                className="group relative flex h-[120px] cursor-pointer items-center overflow-hidden rounded-xl border border-[#f0dfd0] bg-white shadow-xs transition-all duration-300 hover:shadow-md sm:h-[130px]"
              >

                {/* DATE */}

                <div className="z-20 ml-3 flex h-[42px] min-w-[42px] shrink-0 flex-col items-center justify-center rounded-lg bg-[#fff1e8] sm:h-[46px] sm:min-w-[46px]">

                  <strong className="text-base font-bold leading-none text-[#f97316] sm:text-lg">

                    {event.date}

                  </strong>


                  <span className="mt-0.5 text-[8px] font-bold uppercase text-[#f97316] sm:text-[9px]">

                    {event.month}

                  </span>

                </div>


                {/* TEXT */}

                <div className="z-20 flex min-w-0 flex-1 flex-col justify-center py-2 pl-3 pr-2">

                  <h3 className="m-0 truncate text-xs font-bold leading-tight text-[#222] transition-colors group-hover:text-[#f97316] sm:text-sm">

                    {event.title}

                  </h3>


                  <p className="m-0 mt-0.5 truncate text-[10px] font-medium text-[#777]">

                    {event.location}

                  </p>


                  <p className="m-0 mt-2 line-clamp-2 text-[10px] leading-tight text-[#666]">

                    {event.description}

                  </p>

                </div>


                {/* RIGHT IMAGE */}

                <div className="pointer-events-none absolute right-0 top-0 z-10 h-full w-[55%] overflow-hidden">

                  {/* SOFT WHITE BLEND */}

                  <div className="absolute inset-0 z-10 bg-gradient-to-r from-white via-white/60 to-transparent" />


                  <img
                    src={event.image}
                    alt={event.title}
                    className="h-full w-full object-cover object-right transition-transform duration-500 group-hover:scale-105"
                  />

                </div>

              </div>

            ))}

          </div>

        </div>

      </section>


      {/* CALENDAR MODAL */}

      {showCalendar && (

        <EventCalendar
          onClose={() => setShowCalendar(false)}
        />

      )}

    </>

  );

}


export default EventsFestivals;