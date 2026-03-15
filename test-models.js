const { GoogleGenerativeAI } = require("@google/generative-ai");
require('dotenv').config({ path: '.env.local' });

async function listModels() {
  const genAI = new GoogleGenerativeAI(process.env.GOOGLE_GENERATIVE_AI_API_KEY);
  try {
    const result = await genAI.getGenerativeModel({ model: "gemini-1.5-flash" });
    console.log("Gemini 1.5 Flash is reachable via @google/generative-ai");
    
    // Attempting to list models
    // Note: listModels is on the genAI object in some versions, or requires a fetch
    console.log("Checking API access...");
    const response = await fetch(`https://generativelanguage.googleapis.com/v1beta/models?key=${process.env.GOOGLE_GENERATIVE_AI_API_KEY}`);
    const data = await response.json();
    if (data.models) {
      console.log("Available models:");
      data.models.forEach(m => console.log(`- ${m.name}`));
    } else {
      console.log("Could not list models:", data);
    }
  } catch (err) {
    console.error("Error:", err.message);
  }
}

listModels();