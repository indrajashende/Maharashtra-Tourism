import { BrowserRouter, Routes, Route } from "react-router-dom";

import MainLayout from "../layouts/MainLayout";

import Home from "../pages/Home/Home";
import AITripPlanner from "../pages/AITripPlanner";

import KonkanCoast from "../Destinations/KonkanCoast";
import PuneRegion from "../Destinations/PuneRegion";
import NashikRegion from "../Destinations/NashikRegion";
import MarathwadaRegion from "../Destinations/MarathwadaRegion";
import VidarbhaRegion from "../Destinations/VidarbhaRegion";
import KhandeshRegion from "../Destinations/KhandeshRegion";


const AppRoutes = () => {
  return (
    <BrowserRouter>

      <Routes>

        {/* =====================================================
            HOME PAGE
        ====================================================== */}

        <Route path="/" element={<MainLayout />}>

          <Route
            index
            element={<Home />}
          />

        </Route>


        {/* =====================================================
            AI TRIP PLANNER
        ====================================================== */}

        <Route
          path="/ai-trip-planner"
          element={<AITripPlanner />}
        />


        {/* =====================================================
            DESTINATIONS
        ====================================================== */}


        {/* KONKAN COAST */}

        <Route
          path="/destinations/konkan-coast"
          element={<KonkanCoast />}
        />


        {/* PUNE REGION */}

        <Route
          path="/destinations/pune-region"
          element={<PuneRegion />}
        />


        {/* NASHIK REGION */}

        <Route
          path="/destinations/nashik-region"
          element={<NashikRegion />}
        />


        {/* MARATHWADA REGION */}

        <Route
          path="/destinations/marathwada"
          element={<MarathwadaRegion />}
        />


        {/* VIDARBHA REGION */}

        <Route
          path="/destinations/vidarbha"
          element={<VidarbhaRegion />}
        />
        <Route
  path="/destinations/khandesh-region"
  element={<KhandeshRegion />}
/>

      </Routes>

    </BrowserRouter>
  );
};


export default AppRoutes;