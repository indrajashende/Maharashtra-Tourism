// Header and Navigation Components
import TopBar from "../components/TopBar/TopBar";
import Header from "../components/Header/Header";
import Navbar from "../components/Navbar/Navbar";

// Main Content Sections
import Hero from "../components/Hero/Hero";
import QuickBooking from "../components/QuickBooking/QuickBooking";
import Experience from "../components/Experience/Experience";
import Destinations from "../components/Destinations/Destinations";
import TripPlanner from "../components/TripPlanner/TripPlanner";
import EventsFestivals from "../components/EventsFestivals/EventsFestivals";
import Industry from "../components/Industry/Industry";

// Footer Component
import Footer from "../components/Footer/Footer";

function MainLayout() {
  return (
    <>
      {/* Top Bar (Orange Navigation Bar) */}
      <TopBar />

      {/* Top Navigation */}
      <Header />
      <Navbar />

      {/* Page Content Sections */}
      <Hero />
      <QuickBooking />
      <Experience />
      <Destinations />
      <TripPlanner />
      <EventsFestivals />
      <Industry />

      {/* Page Footer */}
      <Footer />
    </>
  );
}

export default MainLayout;