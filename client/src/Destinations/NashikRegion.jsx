import React from "react";

import saputara from "./assets/Saputara.png";
import pandavleni from "./assets/pandavleni.png";
import igatpuri from "./assets/Igatpuri.png";
import trimbakeshwar from "./assets/trimbakeshwar.png";

import {
    FiCalendar,
    FiUsers,
    FiClock,
    FiSun,
} from "react-icons/fi";

const NashikRegion = () => {

    // =====================================================
    // POPULAR PLACES
    // =====================================================

    const popularPlaces = [
        {
            name: "Saputara",
            image: saputara,
            description:
                "A scenic hill destination known for pleasant weather, lush greenery and beautiful landscapes.",
        },
        {
            name: "Pandavleni Caves",
            image: pandavleni,
            description:
                "Ancient rock-cut caves offering a glimpse into Buddhist heritage and history.",
        },
        {
            name: "Igatpuri",
            image: igatpuri,
            description:
                "A peaceful hill destination surrounded by green mountains, waterfalls and scenic valleys.",
        },
        {
            name: "Trimbakeshwar",
            image: trimbakeshwar,
            description:
                "A sacred pilgrimage destination famous for the ancient Trimbakeshwar Jyotirlinga Temple.",
        },
    ];


    return (
        <div className="w-full bg-white text-[#172033]">


            {/* =====================================================
                HERO SECTION
            ====================================================== */}

            <section className="relative w-full min-h-[540px] md:min-h-[620px] overflow-hidden">

                {/* Background Image */}

                <div
                    className="absolute inset-0 bg-cover bg-center"
                    style={{
                        backgroundImage: `url(${igatpuri})`,
                    }}
                ></div>


                {/* Dark Overlay */}

                <div className="absolute inset-0 bg-gradient-to-r from-[#071827]/85 via-[#071827]/60 to-[#071827]/25"></div>


                {/* Orange Soft Overlay */}

                <div className="absolute inset-0 bg-gradient-to-r from-transparent via-transparent to-[#f97316]/20"></div>


                {/* Hero Content */}

                <div className="relative z-10 max-w-[1400px] mx-auto px-6 sm:px-10 md:px-16 lg:px-20 min-h-[540px] md:min-h-[620px] flex items-center">

                    <div className="max-w-[720px] pt-12">


                        {/* Main Heading */}

                        <h1 className="font-['Playfair_Display',serif] text-4xl sm:text-5xl md:text-6xl lg:text-7xl font-bold text-white leading-tight">
                            NASHIK REGION
                        </h1>


                        {/* Orange Subtitle */}

                        <h2 className="mt-4 text-xl sm:text-2xl md:text-3xl font-semibold text-[#f97316]">
                            Where Spirituality Meets Nature
                        </h2>


                        {/* Description */}

                        <p className="mt-6 max-w-[650px] text-white/90 text-base sm:text-lg leading-8 font-poppins">
                            The Nashik Region is known for its sacred temples, ancient caves,
                            scenic hill stations, vineyards and beautiful natural landscapes.
                            It offers a unique blend of spirituality, history, culture and
                            outdoor experiences.
                        </p>

                    </div>

                </div>

            </section>


            {/* =====================================================
                POPULAR PLACES
            ====================================================== */}

            <section
                id="popular-places"
                className="w-full py-16 md:py-20 px-5 sm:px-8 md:px-12 lg:px-16"
            >

                <div className="max-w-[1400px] mx-auto">


                    {/* Section Heading */}

                    <div className="text-center mb-10">

                        <h2 className="font-['Playfair_Display',serif] text-3xl md:text-4xl font-bold text-[#172033]">
                            POPULAR PLACES IN{" "}
                            <span className="text-[#f97316]">
                                NASHIK REGION
                            </span>
                        </h2>

                        <div className="w-16 h-[3px] bg-[#f97316] mx-auto mt-4"></div>

                        <p className="mt-4 text-gray-600">
                            Explore spiritual landmarks, historic sites and scenic
                            destinations across the Nashik Region.
                        </p>

                    </div>


                    {/* Cards Grid */}

                    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">

                        {popularPlaces.map((place, index) => (

                            <div
                                key={index}
                                className="bg-white border border-[#eeeeee] rounded-xl overflow-hidden shadow-sm hover:shadow-lg transition-all duration-300 group"
                            >

                                {/* Image */}

                                <div className="relative h-[220px] overflow-hidden">

                                    <img
                                        src={place.image}
                                        alt={place.name}
                                        className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                                    />

                                </div>


                                {/* Card Content */}

                                <div className="p-5">

                                    <h3 className="text-lg font-semibold text-[#172033]">
                                        {place.name}
                                    </h3>

                                    <p className="mt-3 text-sm text-gray-600 leading-6 min-h-[48px]">
                                        {place.description}
                                    </p>

                                </div>

                            </div>

                        ))}

                    </div>

                </div>

            </section>


            {/* =====================================================
                ABOUT + QUICK INFORMATION
            ====================================================== */}

            <section className="w-full py-12 md:py-16 px-5 sm:px-8 md:px-12 lg:px-16">

                <div className="max-w-[1400px] mx-auto grid grid-cols-1 lg:grid-cols-2 gap-6">


                    {/* ABOUT */}

                    <div className="border border-[#eeeeee] rounded-xl p-7 md:p-9 bg-white shadow-sm">

                        <h2 className="font-['Playfair_Display',serif] text-2xl md:text-3xl font-bold text-[#172033]">
                            ABOUT NASHIK REGION
                        </h2>

                        <div className="w-14 h-[3px] bg-[#f97316] mt-3 mb-6"></div>

                        <p className="text-gray-600 leading-7">
                            The Nashik Region is one of Maharashtra's most diverse
                            tourism destinations, combining spirituality, heritage,
                            nature and scenic landscapes.
                        </p>

                        <p className="mt-4 text-gray-600 leading-7">
                            From the sacred Trimbakeshwar Temple and ancient Pandavleni
                            Caves to the peaceful hills of Igatpuri, the region offers
                            memorable experiences for pilgrims, nature lovers and
                            travellers.
                        </p>

                    </div>


                    {/* QUICK INFORMATION */}

                    <div className="border border-[#eeeeee] rounded-xl p-7 md:p-9 shadow-sm">

                        <h2 className="font-['Playfair_Display',serif] text-2xl md:text-3xl font-bold text-[#172033]">
                            QUICK INFORMATION
                        </h2>

                        <div className="w-14 h-[3px] bg-[#f97316] mt-3 mb-5"></div>


                        {/* Best Time */}

                        <div className="flex items-center gap-5 py-5 border-b border-[#eadfd5]">

                            <FiCalendar className="text-2xl text-[#f97316] shrink-0" />

                            <div className="flex-1">

                                <h3 className="font-semibold text-[#172033]">
                                    Best Time to Visit
                                </h3>

                            </div>

                            <span className="text-gray-600 text-sm">
                                October – March
                            </span>

                        </div>


                        {/* Ideal For */}

                        <div className="flex items-center gap-5 py-5 border-b border-[#eadfd5]">

                            <FiUsers className="text-2xl text-[#f97316] shrink-0" />

                            <div className="flex-1">

                                <h3 className="font-semibold text-[#172033]">
                                    Ideal For
                                </h3>

                            </div>

                            <span className="text-gray-600 text-sm">
                                Families, Pilgrims,
                                <br />
                                Nature Lovers
                            </span>

                        </div>


                        {/* Duration */}

                        <div className="flex items-center gap-5 pt-5">

                            <FiClock className="text-2xl text-[#f97316] shrink-0" />

                            <div className="flex-1">

                                <h3 className="font-semibold text-[#172033]">
                                    Recommended Duration
                                </h3>

                            </div>

                            <span className="text-gray-600 text-sm">
                                2 – 4 Days
                            </span>

                        </div>

                    </div>

                </div>

            </section>


            {/* =====================================================
                WHY VISIT NASHIK
            ====================================================== */}

            <section className="w-full py-16 md:py-20 px-5 sm:px-8 md:px-12 lg:px-16 bg-[#fffaf5]">

                <div className="max-w-[1400px] mx-auto">


                    {/* Heading */}

                    <div className="text-center mb-12 md:mb-14">

                        <h2 className="font-['Playfair_Display',serif] text-3xl md:text-4xl lg:text-5xl font-bold text-[#172033]">

                            WHY VISIT{" "}

                            <span className="text-[#f97316]">
                                NASHIK REGION?
                            </span>

                        </h2>

                        <div className="w-16 h-[3px] bg-[#f97316] mx-auto mt-5"></div>

                        <p className="mt-5 max-w-2xl mx-auto text-gray-600 text-sm md:text-base leading-7">
                            Discover sacred temples, ancient heritage, scenic hills
                            and unforgettable experiences across the Nashik Region.
                        </p>

                    </div>


                    {/* Features */}

                    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5 lg:gap-0">


                        {/* 01 */}

                        <div className="group bg-white border border-[#f1e4d8] rounded-xl lg:rounded-none lg:rounded-l-xl px-7 py-8 md:px-8 md:py-9 shadow-sm">

                            <div className="w-12 h-12 flex items-center justify-center rounded-full bg-[#fff1e6] text-[#f97316] text-lg font-bold mb-6 group-hover:bg-[#f97316] group-hover:text-white transition-all duration-300">
                                01
                            </div>

                            <h3 className="text-xl font-semibold text-[#172033]">
                                Spiritual Heritage
                            </h3>

                            <div className="w-10 h-[2px] bg-[#f97316] mt-3 mb-4"></div>

                            <p className="text-gray-600 leading-7 text-sm md:text-base">
                                Visit sacred temples and experience the spiritual
                                heritage of Trimbakeshwar and Nashik.
                            </p>

                        </div>


                        {/* 02 */}

                        <div className="group bg-white border border-[#f1e4d8] rounded-xl lg:rounded-none px-7 py-8 md:px-8 md:py-9 shadow-sm">

                            <div className="w-12 h-12 flex items-center justify-center rounded-full bg-[#fff1e6] text-[#f97316] text-lg font-bold mb-6 group-hover:bg-[#f97316] group-hover:text-white transition-all duration-300">
                                02
                            </div>

                            <h3 className="text-xl font-semibold text-[#172033]">
                                Ancient Caves
                            </h3>

                            <div className="w-10 h-[2px] bg-[#f97316] mt-3 mb-4"></div>

                            <p className="text-gray-600 leading-7 text-sm md:text-base">
                                Explore the historic Pandavleni Caves and discover
                                the region's ancient Buddhist heritage.
                            </p>

                        </div>


                        {/* 03 */}

                        <div className="group bg-white border border-[#f1e4d8] rounded-xl lg:rounded-none px-7 py-8 md:px-8 md:py-9 shadow-sm">

                            <div className="w-12 h-12 flex items-center justify-center rounded-full bg-[#fff1e6] text-[#f97316] text-lg font-bold mb-6 group-hover:bg-[#f97316] group-hover:text-white transition-all duration-300">
                                03
                            </div>

                            <h3 className="text-xl font-semibold text-[#172033]">
                                Scenic Hills
                            </h3>

                            <div className="w-10 h-[2px] bg-[#f97316] mt-3 mb-4"></div>

                            <p className="text-gray-600 leading-7 text-sm md:text-base">
                                Enjoy the peaceful landscapes, greenery and
                                refreshing climate of Igatpuri and surrounding hills.
                            </p>

                        </div>


                        {/* 04 */}

                        <div className="group bg-white border border-[#f1e4d8] rounded-xl lg:rounded-none lg:rounded-r-xl px-7 py-8 md:px-8 md:py-9 shadow-sm">

                            <div className="w-12 h-12 flex items-center justify-center rounded-full bg-[#fff1e6] text-[#f97316] text-lg font-bold mb-6 group-hover:bg-[#f97316] group-hover:text-white transition-all duration-300">
                                04
                            </div>

                            <h3 className="text-xl font-semibold text-[#172033]">
                                Nature & Adventure
                            </h3>

                            <div className="w-10 h-[2px] bg-[#f97316] mt-3 mb-4"></div>

                            <p className="text-gray-600 leading-7 text-sm md:text-base">
                                Experience scenic valleys, waterfalls, trekking
                                routes and peaceful natural surroundings.
                            </p>

                        </div>

                    </div>

                </div>

            </section>


            {/* =====================================================
                THINGS TO DO + LOCAL CUISINE + TRAVEL INFORMATION
            ====================================================== */}

            <section className="w-full py-12 md:py-16 px-5 sm:px-8 md:px-12 lg:px-16">

                <div className="max-w-[1400px] mx-auto grid grid-cols-1 lg:grid-cols-3 gap-6">


                    {/* THINGS TO DO */}

                    <div className="border border-[#eeeeee] rounded-xl p-7 bg-white shadow-sm">

                        <h2 className="font-['Playfair_Display',serif] text-2xl font-bold">
                            THINGS TO DO
                        </h2>

                        <div className="w-12 h-[3px] bg-[#f97316] mt-3 mb-5"></div>

                        <ul className="space-y-4 text-gray-600">

                            <li className="flex gap-3">
                                <span className="text-[#f97316]">●</span>
                                Visit the sacred Trimbakeshwar Temple
                            </li>

                            <li className="flex gap-3">
                                <span className="text-[#f97316]">●</span>
                                Explore the historic Pandavleni Caves
                            </li>

                            <li className="flex gap-3">
                                <span className="text-[#f97316]">●</span>
                                Enjoy scenic views in Igatpuri
                            </li>

                            <li className="flex gap-3">
                                <span className="text-[#f97316]">●</span>
                                Explore Nashik's vineyards and wine culture
                            </li>

                            <li className="flex gap-3">
                                <span className="text-[#f97316]">●</span>
                                Experience local festivals and traditions
                            </li>

                        </ul>

                    </div>


                    {/* LOCAL CUISINE */}

                    <div className="border border-[#eeeeee] rounded-xl p-7 bg-white shadow-sm">

                        <h2 className="font-['Playfair_Display',serif] text-2xl font-bold">
                            LOCAL CUISINE
                        </h2>

                        <div className="w-12 h-[3px] bg-[#f97316] mt-3 mb-5"></div>

                        <ul className="space-y-4 text-gray-600">

                            <li className="flex gap-3">
                                <span className="text-[#f97316]">●</span>
                                Misal Pav
                            </li>

                            <li className="flex gap-3">
                                <span className="text-[#f97316]">●</span>
                                Kanda Bhaji
                            </li>

                            <li className="flex gap-3">
                                <span className="text-[#f97316]">●</span>
                                Sabudana Khichdi
                            </li>

                            <li className="flex gap-3">
                                <span className="text-[#f97316]">●</span>
                                Puran Poli
                            </li>

                            <li className="flex gap-3">
                                <span className="text-[#f97316]">●</span>
                                Local Maharashtrian Cuisine
                            </li>

                        </ul>

                    </div>


                    {/* TRAVEL INFORMATION */}

                    <div className="border border-[#eeeeee] rounded-xl bg-white shadow-sm overflow-hidden">


                        {/* Best Time */}

                        <div className="p-7 border-b border-[#eeeeee]">

                            <div className="flex items-start justify-between gap-5">

                                <div>

                                    <h2 className="font-['Playfair_Display',serif] text-xl font-bold">
                                        BEST TIME TO VISIT
                                    </h2>

                                    <div className="w-12 h-[3px] bg-[#f97316] mt-3 mb-4"></div>

                                    <p className="text-gray-600 leading-7 text-sm">
                                        October to March is ideal for sightseeing,
                                        temple visits and exploring the scenic
                                        destinations around the Nashik Region.
                                    </p>

                                </div>

                                <div className="w-14 h-14 rounded-full bg-[#fff7ed] flex items-center justify-center shrink-0">

                                    <FiCalendar className="text-2xl text-[#f97316]" />

                                </div>

                            </div>

                        </div>


                        {/* Travel Tip */}

                        <div className="p-7">

                            <div className="flex items-start justify-between gap-5">

                                <div>

                                    <h2 className="font-['Playfair_Display',serif] text-xl font-bold">
                                        TRAVEL TIP
                                    </h2>

                                    <div className="w-12 h-[3px] bg-[#f97316] mt-3 mb-4"></div>

                                    <p className="text-gray-600 leading-7 text-sm">
                                        Plan your route in advance to explore
                                        temples, caves, hill stations and other
                                        attractions comfortably.
                                    </p>

                                </div>

                                <div className="w-14 h-14 rounded-full bg-[#fff7ed] flex items-center justify-center shrink-0">

                                    <FiSun className="text-2xl text-[#f97316]" />

                                </div>

                            </div>

                        </div>

                    </div>

                </div>

            </section>


            {/* =====================================================
                FOOTER
            ====================================================== */}

            <footer className="w-full bg-gradient-to-r from-[#f97316] to-[#fb923c] text-white">

                <div className="max-w-[1400px] mx-auto px-5 sm:px-8 md:px-12 lg:px-16 py-5">

                    <div className="flex flex-col md:flex-row items-center justify-between gap-3 text-sm">

                        <p className="text-white/95 text-center md:text-left">
                            © 2026 Maharashtra Tourism. All Rights Reserved.
                        </p>

                        <p className="text-white/90 text-center md:text-right">
                            Department of Tourism, Government of Maharashtra
                        </p>

                    </div>

                </div>

            </footer>

        </div>
    );
};

export default NashikRegion;