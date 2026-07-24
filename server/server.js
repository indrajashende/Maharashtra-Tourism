const express = require("express");
const cors = require("cors");
const dotenv = require("dotenv");
const { GoogleGenerativeAI } = require("@google/generative-ai");

dotenv.config();

const app = express();
app.use(
    cors({
        origin: [
            "https://tourism.sangammilk.in",
            "http://localhost:5173"
        ],
        methods: ["GET", "POST"],
    })
);

app.use(express.json());
// ==========================================
// GEMINI API SETUP
// ==========================================

const genAI = new GoogleGenerativeAI(
    process.env.GEMINI_API_KEY
);

// ==========================================
// 10 TRIAL REQUEST LIMIT
// ==========================================

let trialRequests = 0;
const MAX_TRIAL_REQUESTS = 1000;

// ==========================================
// AI TRIP PLANNER
// ==========================================

app.post("/api/plan-trip", async (req, res) => {
    try {
        // ======================================
        // CHECK TRIAL LIMIT
        // ======================================

        if (trialRequests >= MAX_TRIAL_REQUESTS) {
            return res.status(429).json({
                success: false,
                message:
                    "Trial limit reached. Maximum 10 AI trip planning requests allowed.",
                trialRequestsUsed: trialRequests,
                trialRequestsRemaining: 0,
            });
        }

        // ======================================
        // GET REQUEST DATA
        // ======================================

        const {
            destination,
            days = 3,
            budget = "Moderate",
            travellers = "Couple",
        } = req.body;

        // ======================================
        // VALIDATE DESTINATION
        // ======================================

        if (!destination) {
            return res.status(400).json({
                success: false,
                message: "Destination is required",
            });
        }

        // ======================================
        // GEMINI MODEL
        // ======================================

        const model = genAI.getGenerativeModel({
            model: "gemini-3.5-flash-lite",

            // IMPORTANT:
            // Force Gemini to return JSON
            generationConfig: {
                responseMimeType: "application/json",
            },
        });

        // ======================================
        // AI PROMPT
        // ======================================

        const prompt = `
You are an expert Maharashtra travel planner.

Create a detailed, realistic and practical travel itinerary for a tourist visiting Maharashtra, India.

Trip Details:

Destination: ${destination}
Number of Days: ${days}
Budget: ${budget}
Travellers: ${travellers}

IMPORTANT RULES:

1. The destination must be a real place in Maharashtra, India.
2. Do not suggest places that are extremely far from the destination.
3. Arrange places in a logical geographical travel order.
4. Create a realistic day-wise itinerary.
5. Consider normal tourist travel time.
6. Do not overload one day with too many places.
7. If the destination is a city, include important attractions in and around that city.
8. If the destination is a tourist region, include relevant nearby attractions.
9. Keep the itinerary practical for ${travellers}.
10. Consider the ${budget} budget.
11. Give realistic Indian Rupee estimates.
12. Use actual tourist attractions wherever possible.
13. Keep each day practical and achievable.

For each day include:

- Day title
- Places to visit in logical travel order
- Suggested time for each place
- Short description of each place
- Suggested food/lunch/dinner
- Travel tip

Also include:

- Best time to visit
- Estimated total budget in Indian Rupees
- Recommended local food
- Suggested accommodation area
- General travel tips

Return the result using exactly this JSON structure:

{
  "destination": "",
  "summary": "",
  "bestTimeToVisit": "",
  "estimatedBudget": "",
  "recommendedFood": [],
  "accommodationArea": "",
  "days": [
    {
      "day": 1,
      "title": "",
      "places": [
        {
          "time": "",
          "name": "",
          "description": ""
        }
      ],
      "food": "",
      "travelTip": ""
    }
  ],
  "generalTips": []
}

IMPORTANT:
Return ONLY JSON.
Do not return markdown.
Do not return code fences.
Do not return explanations.
Do not add comments inside JSON.
`;

        // ======================================
        // CALL GEMINI
        // ======================================

        const result = await model.generateContent(prompt);

        const response = result.response;

        let text = response.text().trim();

        console.log("RAW GEMINI RESPONSE:");
        console.log(text);

        // ======================================
        // CLEAN RESPONSE
        // ======================================

        // Remove markdown code fences if Gemini adds them
        text = text
            .replace(/```json/gi, "")
            .replace(/```/g, "")
            .trim();

        // Find JSON object
        const jsonStart = text.indexOf("{");
        const jsonEnd = text.lastIndexOf("}");

        if (jsonStart === -1 || jsonEnd === -1) {
            throw new Error(
                "Gemini did not return a valid JSON object."
            );
        }

        text = text.substring(
            jsonStart,
            jsonEnd + 1
        );

        // ======================================
        // FIX COMMON JSON ISSUES
        // ======================================

        // Remove trailing commas
        text = text.replace(
            /,\s*([}\]])/g,
            "$1"
        );

        // ======================================
        // PARSE JSON
        // ======================================

        let tripPlan;

        try {
            tripPlan = JSON.parse(text);
        } catch (jsonError) {
            console.error(
                "INVALID JSON FROM GEMINI:"
            );

            console.error(text);

            throw jsonError;
        }

        // ======================================
        // COUNT SUCCESSFUL REQUEST
        // ======================================

        trialRequests++;

        console.log(
            `AI Trip Request: ${trialRequests}/${MAX_TRIAL_REQUESTS}`
        );

        // ======================================
        // SEND RESPONSE
        // ======================================

        return res.json({
            success: true,
            trialRequestsUsed: trialRequests,
            trialRequestsRemaining:
                MAX_TRIAL_REQUESTS - trialRequests,
            data: tripPlan,
        });

    } catch (error) {

        console.error(
            "Gemini API Error:",
            error
        );

        // ======================================
        // QUOTA ERROR
        // ======================================

        if (error.status === 429) {
            return res.status(429).json({
                success: false,
                message:
                    "Gemini API quota exceeded. Please try again later.",
            });
        }

        // ======================================
        // JSON ERROR
        // ======================================

        if (
            error instanceof SyntaxError ||
            error.message?.includes("JSON")
        ) {
            return res.status(500).json({
                success: false,
                message:
                    "AI returned an invalid trip plan format. Please try again.",
            });
        }

        // ======================================
        // GENERAL ERROR
        // ======================================

        return res.status(500).json({
            success: false,
            message:
                "Failed to generate trip plan",
            error: error.message,
        });
    }
});

// ==========================================
// AI TRIP CHAT
// ==========================================

app.post("/api/ask-trip-ai", async (req, res) => {
    try {
        const {
            question,
            destination,
            tripPlan,
        } = req.body;

        // Validate question
        if (!question) {
            return res.status(400).json({
                success: false,
                message: "Question is required",
            });
        }

        // Gemini Model
        const model = genAI.getGenerativeModel({
            model: "gemini-3.5-flash-lite",
        });

        // AI Prompt
        const prompt = `
You are an expert travel assistant for Maharashtra Tourism.

The user is currently planning a trip to:

Destination:
${destination || "Maharashtra"}

Here is the user's existing AI generated trip plan:

${JSON.stringify(tripPlan || {}, null, 2)}

The user has asked:

"${question}"

Answer the user's question based on the trip destination and existing itinerary.

IMPORTANT RULES:

1. Give practical and useful travel advice.
2. Keep the answer relevant to the user's current trip.
3. If the question is about places, suggest realistic nearby places.
4. If the question is about food, suggest local and relevant food options.
5. If the question is about budget, give realistic Indian Rupee estimates.
6. If the question is about transport, give practical travel options.
7. Do not invent fake tourist attractions.
8. Keep the answer clear and easy to understand.
9. If the question is unrelated to travel, politely say that you can help with travel-related questions.

Return only a normal text answer.
Do not return JSON.
`;

        // Call Gemini
        const result = await model.generateContent(prompt);

        const answer =
            result.response.text().trim();

        console.log("AI CHAT QUESTION:");
        console.log(question);

        console.log("AI CHAT ANSWER:");
        console.log(answer);

        // Send response
        return res.json({
            success: true,
            answer: answer,
        });

    } catch (error) {

        console.error(
            "AI Trip Chat Error:",
            error
        );

        if (error.status === 429) {
            return res.status(429).json({
                success: false,
                message:
                    "Gemini API quota exceeded. Please try again later.",
            });
        }

        return res.status(500).json({
            success: false,
            message:
                "Unable to answer your question.",
            error: error.message,
        });
    }
});

// ==========================================
// SERVER
// ==========================================

const PORT = process.env.PORT || 5000;
app.listen(PORT, () => {
    console.log(
        `AI Trip Planner Server running on http://localhost:${PORT}`
    );
});