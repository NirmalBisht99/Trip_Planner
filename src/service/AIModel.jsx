// src/service/AIModel.jsx
import { GoogleGenerativeAI } from "@google/generative-ai";

// Load Gemini API key from Vite environment variable
const genAI = new GoogleGenerativeAI(import.meta.env.VITE_GEMINI_API_KEY);

export const generateTravelPlan = async (location, days, groupType, budget) => {
  const model = genAI.getGenerativeModel({ model: "gemini-pro" });

  const prompt = `
Generate a ${days}-day travel plan for:
Location: ${location}
Duration: ${days} days
Type: ${groupType}
Budget: ${budget}
Audience: Couple

Return the result strictly in JSON format like this:
{
  "hotels": [
    {
      "name": "",
      "address": "",
      "price_per_night": "",
      "image_url": "",
      "geo_coordinates": "",
      "rating": "",
      "description": ""
    }
  ],
  "itinerary": {
    "day1": [
      {
        "place_name": "",
        "description": "",
        "image_url": "",
        "geo_coordinates": "",
        "ticket_price": "",
        "time_to_travel": "",
        "best_time_to_visit": ""
      }
    ],
    "day2": [],
    "day3": []
  }
}
`;

  try {
    const result = await model.generateContent(prompt);
    const response = await result.response;
    const text = response.text();

    // Sometimes Gemini wraps JSON in Markdown ```json ... ```
    const cleanedText = text.replace(/```json|```/g, "").trim();
    const json = JSON.parse(cleanedText);

    console.log("✅ Gemini Travel Plan:", json);
    return json;
  } catch (error) {
    console.error("❌ Error generating travel plan:", error);
    return null;
  }
};
