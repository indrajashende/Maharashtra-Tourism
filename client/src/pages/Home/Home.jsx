// Header and Navigation Components
import TopBar from "../../components/TopBar/TopBar";
import Header from "../../components/Header/Header";
import Navbar from "../../components/Navbar/Navbar";

// Page Content Components
import Hero from "../../components/Hero/Hero";
import QuickBooking from "../../components/QuickBooking/QuickBooking";
import Experience from "../../components/Experience/Experience";
import Destinations from "../../components/Destinations/Destinations";
import TripPlanner from "../../components/TripPlanner/TripPlanner";
import EventsFestivals from "../../components/EventsFestivals/EventsFestivals";
import Industry from "../../components/Industry/Industry";

// Footer Component
import Footer from "../../components/Footer/Footer";

function Home() {
  return (
    <>
      {/* Top Bar with Language/Helpline */}
      <TopBar />

      {/* Header with Logo and Search */}
      <Header />

      {/* Main Navigation Bar */}
      <Navbar />

      {/* Hero Section */}
      <Hero />

      {/* Quick Booking Options */}
      <QuickBooking />

      {/* Experiences Section */}
      <Experience />

      {/* Destinations Section */}
      <Destinations />

      {/* Trip Planner Tool */}
      <TripPlanner />

      {/* Events & Festivals Section */}
      <EventsFestivals />

      {/* Tourism Industry Section */}
      <Industry />

      {/* Page Footer */}
      <Footer />
    </>
  );
}

export default Home;