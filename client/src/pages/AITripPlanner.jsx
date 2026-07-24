import { useState } from "react";

const AITripPlanner = () => {
  const [destination, setDestination] = useState("");
  const [days, setDays] = useState(3);
  const [budget, setBudget] = useState("Moderate");
  const [travellers, setTravellers] = useState("Couple");

  const [tripPlan, setTripPlan] = useState(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  // ==========================================
  // AI CHAT STATES
  // ==========================================

  const [chatQuestion, setChatQuestion] = useState("");
  const [chatAnswer, setChatAnswer] = useState("");
  const [chatLoading, setChatLoading] = useState(false);
  const [chatError, setChatError] = useState("");

  // ==========================================
  // GENERATE TRIP
  // ==========================================

  const handleGenerateTrip = async (e) => {
    e.preventDefault();

    if (!destination.trim()) {
      setError("Please enter a destination in Maharashtra.");
      return;
    }

    try {
      setLoading(true);
      setError("");
      setTripPlan(null);

      // Reset previous chat
      setChatQuestion("");
      setChatAnswer("");
      setChatError("");

      const response = await fetch(
        `${import.meta.env.VITE_API_URL}/api/plan-trip`,
        {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
          },
          body: JSON.stringify({
            destination,
            days,
            budget,
            travellers,
          }),
        }
      );

      const result = await response.json();

      console.log("AI TRIP RESPONSE:", result);

      if (!response.ok || !result.success) {
        throw new Error(
          result.message || "Failed to generate trip plan"
        );
      }

      setTripPlan(result.data);

      // Scroll to result
      setTimeout(() => {
        document
          .getElementById("trip-result")
          ?.scrollIntoView({
            behavior: "smooth",
          });
      }, 100);

    } catch (error) {
      console.error("Trip Planner Error:", error);

      setError(
        error.message ||
          "Unable to create your trip plan. Please try again."
      );
    } finally {
      setLoading(false);
    }
  };

  // ==========================================
  // ASK AI ABOUT TRIP
  // ==========================================

  const handleAskAI = async (e) => {
    e.preventDefault();

    if (!chatQuestion.trim()) {
      setChatError("Please enter your question.");
      return;
    }

    if (!tripPlan) {
      setChatError(
        "Please generate your trip plan first."
      );
      return;
    }

    try {
      setChatLoading(true);
      setChatError("");
      setChatAnswer("");

      const response = await fetch(
        `${import.meta.env.VITE_API_URL}/api/ask-trip-ai`,
        {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
          },
          body: JSON.stringify({
            question: chatQuestion,
            destination: tripPlan.destination,
            tripPlan: tripPlan,
          }),
        }
      );

      const result = await response.json();

      console.log("AI CHAT RESPONSE:", result);

      if (!response.ok || !result.success) {
        throw new Error(
          result.message ||
            "Failed to get AI response"
        );
      }

      setChatAnswer(result.answer);

    } catch (error) {
      console.error(
        "AI Chat Error:",
        error
      );

      setChatError(
        error.message ||
          "Unable to get AI response. Please try again."
      );

    } finally {
      setChatLoading(false);
    }
  };

  // ==========================================
  // QUICK QUESTIONS
  // ==========================================

  const handleQuickQuestion = (question) => {
    setChatQuestion(question);

    setTimeout(() => {
      document
        .getElementById("ai-chat")
        ?.scrollIntoView({
          behavior: "smooth",
        });
    }, 100);
  };

  return (
    <div className="min-h-screen bg-[#fffaf6] font-['Poppins',sans-serif]">

      {/* =====================================================
          HERO / FORM
      ===================================================== */}

      <section className="bg-gradient-to-br from-[#fff7ed] via-white to-[#fffaf6] py-16 px-4">

        <div className="max-w-5xl mx-auto text-center">

          <span className="inline-block mb-3 text-sm font-semibold tracking-[3px] text-[#f97316]">
            AI TRIP PLANNER
          </span>

          <h1 className="text-4xl md:text-6xl font-bold text-[#222] mb-5">
            Plan Your Maharashtra Journey
          </h1>

          <p className="max-w-2xl mx-auto text-gray-600 text-base md:text-lg">
            Tell us where you want to go, and our AI will create
            a personalised day-by-day travel itinerary for you.
          </p>

          {/* =====================================================
              PLANNER FORM
          ===================================================== */}

          <form
            onSubmit={handleGenerateTrip}
            className="mt-10 bg-white p-5 md:p-8 rounded-3xl shadow-xl border border-[#f1dfd0]"
          >

            <div className="grid grid-cols-1 md:grid-cols-2 gap-5 text-left">

              {/* DESTINATION */}

              <div className="md:col-span-2">

                <label className="block mb-2 text-sm font-semibold text-gray-700">
                  Where do you want to go?
                </label>

                <input
                  type="text"
                  value={destination}
                  onChange={(e) =>
                    setDestination(e.target.value)
                  }
                  placeholder="e.g. Mumbai, Pune, Mahabaleshwar"
                  className="w-full h-14 px-5 rounded-xl border border-gray-200 outline-none focus:border-[#f97316] focus:ring-2 focus:ring-orange-100 text-gray-800"
                />

              </div>

              {/* DAYS */}

              <div>

                <label className="block mb-2 text-sm font-semibold text-gray-700">
                  Number of Days
                </label>

                <select
                  value={days}
                  onChange={(e) =>
                    setDays(Number(e.target.value))
                  }
                  className="w-full h-14 px-5 rounded-xl border border-gray-200 outline-none focus:border-[#f97316] bg-white"
                >
                  <option value={1}>1 Day</option>
                  <option value={2}>2 Days</option>
                  <option value={3}>3 Days</option>
                  <option value={4}>4 Days</option>
                  <option value={5}>5 Days</option>
                  <option value={6}>6 Days</option>
                  <option value={7}>7 Days</option>
                </select>

              </div>

              {/* BUDGET */}

              <div>

                <label className="block mb-2 text-sm font-semibold text-gray-700">
                  Budget
                </label>

                <select
                  value={budget}
                  onChange={(e) =>
                    setBudget(e.target.value)
                  }
                  className="w-full h-14 px-5 rounded-xl border border-gray-200 outline-none focus:border-[#f97316] bg-white"
                >
                  <option value="Budget">
                    Budget
                  </option>

                  <option value="Moderate">
                    Moderate
                  </option>

                  <option value="Luxury">
                    Luxury
                  </option>
                </select>

              </div>

              {/* TRAVELLERS */}

              <div className="md:col-span-2">

                <label className="block mb-2 text-sm font-semibold text-gray-700">
                  Travelling With
                </label>

                <select
                  value={travellers}
                  onChange={(e) =>
                    setTravellers(e.target.value)
                  }
                  className="w-full h-14 px-5 rounded-xl border border-gray-200 outline-none focus:border-[#f97316] bg-white"
                >
                  <option value="Solo">
                    Solo
                  </option>

                  <option value="Couple">
                    Couple
                  </option>

                  <option value="Family">
                    Family
                  </option>

                  <option value="Friends">
                    Friends
                  </option>
                </select>

              </div>

            </div>

            {/* ERROR */}

            {error && (
              <div className="mt-5 p-4 rounded-xl bg-red-50 border border-red-200 text-red-600 text-sm">
                {error}
              </div>
            )}

            {/* BUTTON */}

            <button
              type="submit"
              disabled={loading}
              className="mt-7 w-full md:w-auto px-10 py-4 rounded-full bg-gradient-to-r from-[#ff8a00] via-[#f97316] to-[#ea580c] text-white font-semibold text-base shadow-lg hover:shadow-xl transition-all disabled:opacity-60 disabled:cursor-not-allowed"
            >
              {loading
                ? "Creating Your Trip..."
                : "✨ Generate My Trip"}
            </button>

          </form>

        </div>

      </section>

      {/* =====================================================
          LOADING
      ===================================================== */}

      {loading && (
        <section className="py-16 px-4">

          <div className="max-w-4xl mx-auto text-center">

            <div className="w-14 h-14 mx-auto border-4 border-orange-200 border-t-[#f97316] rounded-full animate-spin" />

            <h2 className="mt-6 text-2xl font-bold text-gray-800">
              Creating your perfect Maharashtra itinerary...
            </h2>

            <p className="mt-2 text-gray-500">
              Our AI is planning places, food and travel tips for you.
            </p>

          </div>

        </section>
      )}

      {/* =====================================================
          TRIP RESULT
      ===================================================== */}

      {tripPlan && !loading && (

        <section
          id="trip-result"
          className="py-14 px-4"
        >

          <div className="max-w-6xl mx-auto">

            {/* RESULT HEADER */}

            <div className="bg-white rounded-3xl p-6 md:p-10 shadow-lg border border-[#f1dfd0]">

              <div className="flex flex-col md:flex-row md:items-start md:justify-between gap-6">

                <div>

                  <span className="text-sm font-semibold tracking-widest text-[#f97316]">
                    YOUR PERSONALIZED ITINERARY
                  </span>

                  <h2 className="mt-2 text-3xl md:text-5xl font-bold text-gray-900">
                    {tripPlan.destination}
                  </h2>

                  <p className="mt-4 max-w-3xl text-gray-600 leading-relaxed">
                    {tripPlan.summary}
                  </p>

                </div>

              </div>

              {/* QUICK INFO */}

              <div className="mt-8 grid grid-cols-1 sm:grid-cols-3 gap-4">

                <div className="p-5 rounded-2xl bg-orange-50">

                  <span className="text-xs text-gray-500">
                    BEST TIME TO VISIT
                  </span>

                  <p className="mt-2 font-semibold text-gray-800">
                    {tripPlan.bestTimeToVisit}
                  </p>

                </div>

                <div className="p-5 rounded-2xl bg-orange-50">

                  <span className="text-xs text-gray-500">
                    ESTIMATED BUDGET
                  </span>

                  <p className="mt-2 font-semibold text-gray-800">
                    {tripPlan.estimatedBudget}
                  </p>

                </div>

                <div className="p-5 rounded-2xl bg-orange-50">

                  <span className="text-xs text-gray-500">
                    STAY AREA
                  </span>

                  <p className="mt-2 font-semibold text-gray-800">
                    {tripPlan.accommodationArea}
                  </p>

                </div>

              </div>

            </div>

            {/* =================================================
                RECOMMENDED FOOD
            ================================================= */}

            {tripPlan.recommendedFood?.length > 0 && (

              <div className="mt-8">

                <h2 className="text-2xl font-bold text-gray-900">
                  Recommended Local Food
                </h2>

                <div className="mt-4 flex flex-wrap gap-3">

                  {tripPlan.recommendedFood.map(
                    (food, index) => (

                      <span
                        key={index}
                        className="px-5 py-3 bg-white border border-orange-100 rounded-full text-sm font-medium text-gray-700 shadow-sm"
                      >
                        🍴 {food}
                      </span>

                    )
                  )}

                </div>

              </div>

            )}

            {/* =================================================
                DAY BY DAY
            ================================================= */}

            <div className="mt-12">

              <h2 className="text-3xl font-bold text-gray-900">
                Your Day-by-Day Itinerary
              </h2>

              <div className="mt-8 space-y-8">

                {tripPlan.days?.map((day) => (

                  <div
                    key={day.day}
                    className="bg-white rounded-3xl border border-[#f1dfd0] shadow-md overflow-hidden"
                  >

                    {/* DAY HEADER */}

                    <div className="p-6 md:p-8 bg-gradient-to-r from-[#fff7ed] to-white">

                      <span className="text-sm font-bold text-[#f97316]">
                        DAY {day.day}
                      </span>

                      <h3 className="mt-1 text-2xl md:text-3xl font-bold text-gray-900">
                        {day.title}
                      </h3>

                    </div>

                    {/* PLACES */}

                    <div className="p-6 md:p-8">

                      <div className="space-y-6">

                        {day.places?.map(
                          (place, index) => (

                            <div
                              key={index}
                              className="flex gap-4"
                            >

                              {/* TIMELINE */}

                              <div className="flex flex-col items-center">

                                <div className="w-3 h-3 mt-2 rounded-full bg-[#f97316]" />

                                {index !==
                                  day.places.length - 1 && (
                                  <div className="w-px flex-1 mt-2 bg-orange-200" />
                                )}

                              </div>

                              {/* CONTENT */}

                              <div className="pb-5">

                                <span className="text-sm font-semibold text-[#f97316]">
                                  {place.time}
                                </span>

                                <h4 className="mt-1 text-lg font-bold text-gray-900">
                                  {place.name}
                                </h4>

                                <p className="mt-2 text-sm leading-relaxed text-gray-600">
                                  {place.description}
                                </p>

                              </div>

                            </div>

                          )
                        )}

                      </div>

                      {/* FOOD + TIP */}

                      <div className="mt-5 grid grid-cols-1 md:grid-cols-2 gap-4">

                        <div className="p-5 rounded-2xl bg-orange-50">

                          <h4 className="font-bold text-gray-900">
                            🍴 Food Suggestions
                          </h4>

                          <p className="mt-2 text-sm text-gray-600 leading-relaxed">
                            {day.food}
                          </p>

                        </div>

                        <div className="p-5 rounded-2xl bg-gray-50">

                          <h4 className="font-bold text-gray-900">
                            💡 Travel Tip
                          </h4>

                          <p className="mt-2 text-sm text-gray-600 leading-relaxed">
                            {day.travelTip}
                          </p>

                        </div>

                      </div>

                    </div>

                  </div>

                ))}

              </div>

            </div>

            {/* =================================================
                GENERAL TIPS
            ================================================= */}

            {tripPlan.generalTips?.length > 0 && (

              <div className="mt-10 bg-white rounded-3xl p-6 md:p-8 border border-[#f1dfd0]">

                <h2 className="text-2xl font-bold text-gray-900">
                  General Travel Tips
                </h2>

                <div className="mt-5 grid grid-cols-1 md:grid-cols-2 gap-4">

                  {tripPlan.generalTips.map(
                    (tip, index) => (

                      <div
                        key={index}
                        className="flex gap-3 p-4 bg-[#fffaf6] rounded-xl"
                      >

                        <span className="text-[#f97316] font-bold">
                          ✓
                        </span>

                        <p className="m-0 text-sm text-gray-600">
                          {tip}
                        </p>

                      </div>

                    )
                  )}

                </div>

              </div>

            )}

            {/* =====================================================
                ASK AI ABOUT YOUR TRIP
            ===================================================== */}

            <section
              id="ai-chat"
              className="mt-12"
            >

              <div className="relative overflow-hidden bg-gradient-to-br from-[#fff7ed] via-white to-[#fffaf6] rounded-3xl border border-[#f1dfd0] shadow-lg p-6 md:p-10">

                {/* HEADER */}

                <div className="text-center max-w-2xl mx-auto">

                  <div className="w-16 h-16 mx-auto flex items-center justify-center rounded-2xl bg-gradient-to-br from-[#ff8a00] to-[#ea580c] text-white text-3xl shadow-lg">
                    ✨
                  </div>

                  <span className="block mt-5 text-sm font-semibold tracking-[3px] text-[#f97316]">
                    AI TRAVEL ASSISTANT
                  </span>

                  <h2 className="mt-2 text-3xl md:text-4xl font-bold text-gray-900">
                    Have More Questions?
                  </h2>

                  <p className="mt-3 text-gray-600">
                    Ask our AI anything related to your
                    <strong> {tripPlan.destination}</strong> trip.
                  </p>

                </div>

                {/* QUICK QUESTIONS */}

                <div className="mt-8 flex flex-wrap justify-center gap-3">

                  {[
                    "What other places can I visit nearby?",
                    "How can I reduce my trip budget?",
                    "What is the best way to travel locally?",
                    "Suggest some famous local food.",
                  ].map((question, index) => (

                    <button
                      key={index}
                      type="button"
                      onClick={() =>
                        handleQuickQuestion(question)
                      }
                      className="px-4 py-2.5 bg-white border border-orange-100 rounded-full text-sm text-gray-700 hover:bg-orange-50 hover:border-orange-300 transition-all"
                    >
                      {question}
                    </button>

                  ))}

                </div>

                {/* CHAT FORM */}

                <form
                  onSubmit={handleAskAI}
                  className="mt-8 max-w-3xl mx-auto"
                >

                  <div className="flex flex-col sm:flex-row gap-3">

                    <input
                      type="text"
                      value={chatQuestion}
                      onChange={(e) =>
                        setChatQuestion(e.target.value)
                      }
                      placeholder={`Ask anything about your ${tripPlan.destination} trip...`}
                      disabled={chatLoading}
                      className="flex-1 h-14 px-5 rounded-xl border border-gray-200 bg-white outline-none focus:border-[#f97316] focus:ring-2 focus:ring-orange-100 text-gray-800 disabled:opacity-60"
                    />

                    <button
                      type="submit"
                      disabled={chatLoading}
                      className="h-14 px-7 rounded-xl bg-gradient-to-r from-[#ff8a00] via-[#f97316] to-[#ea580c] text-white font-semibold shadow-md hover:shadow-lg transition-all disabled:opacity-60"
                    >
                      {chatLoading
                        ? "Thinking..."
                        : "Ask AI ✨"}
                    </button>

                  </div>

                </form>

                {/* CHAT ERROR */}

                {chatError && (

                  <div className="mt-5 max-w-3xl mx-auto p-4 rounded-xl bg-red-50 border border-red-200 text-red-600 text-sm">
                    {chatError}
                  </div>

                )}

                {/* AI ANSWER */}

                {chatAnswer && (

                  <div className="mt-8 max-w-3xl mx-auto">

                    <div className="flex gap-4">

                      <div className="w-10 h-10 shrink-0 flex items-center justify-center rounded-xl bg-orange-100 text-xl">
                        ✨
                      </div>

                      <div className="flex-1 bg-white border border-orange-100 rounded-2xl p-5 shadow-sm">

                        <div className="text-xs font-semibold tracking-widest text-[#f97316] mb-2">
                          AI TRAVEL ASSISTANT
                        </div>

                        <p className="m-0 text-gray-700 leading-relaxed whitespace-pre-line">
                          {chatAnswer}
                        </p>

                      </div>

                    </div>

                  </div>

                )}

              </div>

            </section>

          </div>

        </section>

      )}

    </div>
  );
};

export default AITripPlanner;