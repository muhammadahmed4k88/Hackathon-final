// server/src/controllers/aiController.js
const { GoogleGenerativeAI } = require("@google/generative-ai");
require('dotenv').config();

// API Key setup
const genAI = new GoogleGenerativeAI(process.env.GEMINI_API_KEY);

exports.getDiagnosis = async (req, res) => {
  try {
    const { symptoms } = req.body; // Frontend se symptoms aayenge

    if (!symptoms) {
      return res.status(400).json({ error: "Please provide symptoms" });
    }

    // Model select karna
    const model = genAI.getGenerativeModel({ model: "gemini-flash-latest"});

    // AI ko instruction dena (Prompt Engineering)
    const prompt = `Act as a professional doctor. A patient is reporting these symptoms: "${symptoms}". 
    
    Please provide:
    1. Potential Diagnosis (What it could be)
    2. Suggested Home Remedies
    3. Warning (When to see a real doctor immediately)
    
    Keep the response concise and helpful.`;

    // Result generate karna
    const result = await model.generateContent(prompt);
    const response = await result.response;
    const text = response.text();

    res.status(200).json({ aiResponse: text });

  } catch (error) {
    console.error("AI Error:", error);
    res.status(500).json({ error: "AI service failed. Try again later." });
  }
};