"use server"

import { geminiModel } from "@/lib/gemini/client";

export interface DamageAnalysisResult {
    damage_level: "severe" | "moderate" | "minor" | "unknown";
    blocked_routes: boolean;
    human_presence_detected: boolean;
    priority_score: number;
    description: string;
}

export async function analyzeDamage(imageBase64: string): Promise<DamageAnalysisResult> {
    if (!process.env.GEMINI_API_KEY) {
        console.warn("GEMINI_API_KEY not found. Returning mock analysis.");
        return {
            damage_level: "severe",
            blocked_routes: true,
            human_presence_detected: true,
            priority_score: 0.95,
            description: "Mock Analysis: API Key missing. Simulating severe flood damage detection.",
        };
    }

    try {
        const prompt = `
      Analyze this disaster image for emergency response.
      Return ONLY a raw JSON object with this structure (no markdown):
      {
        "damage_level": "severe" | "moderate" | "minor",
        "blocked_routes": boolean,
        "human_presence_detected": boolean,
        "priority_score": number (0.0 to 1.0),
        "description": "Short summary of the situation"
      }
    `;

        const imagePart = {
            inlineData: {
                data: imageBase64.split(",")[1] || imageBase64, // Remove prefix if present
                mimeType: "image/jpeg",
            },
        };

        const result = await geminiModel.generateContent([prompt, imagePart]);
        const response = await result.response;
        const text = response.text();

        // Clean markdown if present
        const cleanedText = text.replace(/```json/g, "").replace(/```/g, "").trim();

        return JSON.parse(cleanedText) as DamageAnalysisResult;
    } catch (error) {
        console.error("Gemini Analysis Failed:", error);
        return {
            damage_level: "unknown",
            blocked_routes: false,
            human_presence_detected: false,
            priority_score: 0,
            description: "Analysis failed due to an error.",
        };
    }
}
