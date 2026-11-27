import express from "express";
import mongoose from "mongoose";
import cors from "cors";
import dotenv from "dotenv";
import { GoogleGenerativeAI } from "@google/generative-ai";
import Scope from "./models/Scope.js";

dotenv.config();

const app = express();
const PORT = process.env.PORT || 5000;

app.use(cors());
app.use(express.json());

// Initialize Gemini AI
const genAI = new GoogleGenerativeAI(process.env.GEMINI_API_KEY);

// Connect to MongoDB Atlas
mongoose
  .connect(process.env.MONGODB_URI)
  .then(() => console.log("Connected to MongoDB Atlas"))
  .catch((err) => console.error("MongoDB connection error:", err.message));

// Health check route
app.get("/api/health", (req, res) => {
  res.json({ status: "ok", service: "Cynbit AI Scope Architect API" });
});

// Helper: Try Gemini models in priority order if one experiences 503 high demand
async function generateWithFallback(prompt) {
  const modelsToTry = ["gemini-3.8-flash", "gemini-3.5-flash-lite", "gemini-2.0-flash"];
  let lastError;

  for (const modelName of modelsToTry) {
    try {
      const model = genAI.getGenerativeModel({
        model: modelName,
        generationConfig: {
          responseMimeType: "application/json",
        },
      });
      const result = await model.generateContent(prompt);
      return result.response.text();
    } catch (err) {
      lastError = err;
      console.warn(`Model ${modelName} failed (${err.status || err.message}), trying fallback...`);
      if (![404, 429, 503].includes(err.status)) {
        throw err;
      }
    }
  }
  throw lastError;
}

// POST: Generate AI Scope Blueprint & Save to MongoDB
app.post("/api/scopes/generate", async (req, res) => {
  try {
    const { clientName, clientEmail, rawRequirement } = req.body;

    if (!clientName || !clientEmail || !rawRequirement) {
      return res.status(400).json({
        error: "Client name, email, and project description are required.",
      });
    }

    const prompt = `
You are a Principal Solutions Architect at Cynbit Technologies (an engineering studio specializing in scalable digital platforms, AI automation systems, and high-performance web/mobile engineering).

Analyze the following prospective client's project idea and generate a structured, realistic technical scope and architecture blueprint.

Client Name: ${clientName}
Project Idea / Requirements: "${rawRequirement}"

Return strictly a valid JSON object matching this exact schema:
{
  "projectTitle": "Concise, professional project title",
  "complexityTier": "MVP" | "Growth Scale" | "Enterprise AI",
  "estimatedWeeks": number (integer between 2 and 24),
  "estimatedBudgetRange": "Realistic USD range string, e.g., $4,500 - $7,000",
  "recommendedStack": ["Array of 5 to 7 specific technologies, e.g., React, Node.js, MongoDB, Redis, Docker"],
  "architectureNotes": "2-3 concise sentences explaining the system architecture, database strategy, and scalability approach.",
  "keyFeatures": ["Array of 4 to 6 concrete technical deliverables/features"],
  "milestones": [
    {
      "phase": "Phase 1: Discovery & Core Architecture",
      "duration": "Week 1-2",
      "deliverables": ["Database schema", "Auth & API boilerplate"]
    }
  ]
}
Include 3 to 4 realistic sprint phases in "milestones".
`;

    const responseText = await generateWithFallback(prompt);
    const aiData = JSON.parse(responseText);

    const savedScope = await Scope.create({
      clientName,
      clientEmail,
      rawRequirement,
      projectTitle: aiData.projectTitle,
      complexityTier: ["MVP", "Growth Scale", "Enterprise AI"].includes(
        aiData.complexityTier
      )
        ? aiData.complexityTier
        : "MVP",
      estimatedWeeks: Number(aiData.estimatedWeeks) || 4,
      estimatedBudgetRange: aiData.estimatedBudgetRange || "$3,000 - $5,000",
      recommendedStack: aiData.recommendedStack || ["React", "Node.js", "MongoDB"],
      architectureNotes: aiData.architectureNotes,
      keyFeatures: aiData.keyFeatures || [],
      milestones: aiData.milestones || [],
    });

    res.status(201).json(savedScope);
  } catch (error) {
    console.error("Error generating scope:", error);
    res.status(500).json({
      error: "AI service is temporarily busy. Please try again in a few seconds.",
    });
  }
});

// GET: Fetch all saved project scopes (for Recent Blueprints / Admin Lead View)
app.get("/api/scopes", async (req, res) => {
  try {
    const scopes = await Scope.find().sort({ createdAt: -1 }).limit(20);
    res.json(scopes);
  } catch (error) {
    console.error("Error fetching scopes:", error);
    res.status(500).json({ error: "Failed to fetch saved scopes." });
  }
});

// DELETE: Delete a scope entry (useful for Admin Lead management)
app.delete("/api/scopes/:id", async (req, res) => {
  try {
    await Scope.findByIdAndDelete(req.params.id);
    res.json({ message: "Scope deleted successfully." });
  } catch (error) {
    res.status(500).json({ error: "Failed to delete scope." });
  }
});

app.listen(PORT, () => {
  console.log(`Server running on http://localhost:${PORT}`);
});