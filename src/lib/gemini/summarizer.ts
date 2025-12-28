import { GoogleGenerativeAI } from "@google/generative-ai";

const genAI = new GoogleGenerativeAI(process.env.GEMINI_API_KEY || "dummy_key");

export interface AIAnalysis {
    summary_en: string;
    summary_hi: string;
    risk_level: "CRITICAL" | "HIGH" | "MODERATE" | "LOW" | "UNKNOWN";
    confidence: number;
    location: string;
    official_source_url?: string;
    is_fallback?: boolean;
}

export async function summarizeNews(title: string, content: string): Promise<AIAnalysis> {
    // FALLBACK MODE: If no API key or dummy key, skip AI
    if (!process.env.GEMINI_API_KEY || process.env.GEMINI_API_KEY.length < 10) {
        console.log("AI Skipped: No API Key. Using Passthrough Mode.");
        return createFallbackAnalysis(title, content);
    }

    const model = genAI.getGenerativeModel({ model: "gemini-1.5-pro" });

    const prompt = `
    You are an expert disaster response AI for India.
    Analyze the following news item:
    Title: ${title}
    Content: ${content}

    Task:
    1. Summarize the event in English (concise, < 30 words).
    2. Translate the summary to Hindi.
    3. Assess the Risk Level (CRITICAL, HIGH, MODERATE, LOW).
    4. Extract the specific location in India (State/District).
    5. Assign a confidence score (0-1).

    Output STRICT JSON format:
    {
      "summary_en": "...",
      "summary_hi": "...",
      "risk_level": "...",
      "confidence": 0.xx,
      "location": "..."
    }
  `;

    try {
        const result = await model.generateContent(prompt);
        const response = await result.response;
        const text = response.text();
        // Clean JSON markdown if present
        const jsonStr = text.replace(/```json/g, '').replace(/```/g, '').trim();
        return JSON.parse(jsonStr);
    } catch (error: any) {
        console.error("Gemini Failure (Falling back to raw text):", error.message);
        return createFallbackAnalysis(title, content);
    }
}

function createFallbackAnalysis(title: string, content: string): AIAnalysis {
    const text = (title + " " + content).toLowerCase();
    let risk_level: "CRITICAL" | "HIGH" | "MODERATE" | "LOW" | "UNKNOWN" = "UNKNOWN";

    // Heuristic Risk Estimation for Offline Mode
    if (text.includes("dead") || text.includes("killed") || text.includes("casualty") || text.includes("crushed")) {
        risk_level = "CRITICAL";
    } else if (text.includes("severe") || text.includes("warning") || text.includes("urgent") || text.includes("evacuate")) {
        risk_level = "HIGH";
    } else if (text.includes("alert") || text.includes("monitor") || text.includes("risk")) {
        risk_level = "MODERATE";
    } else {
        risk_level = "LOW";
    }

    // Attempt to extract broad location from common Indian states (Simple visual aid, not exhaustive)
    const regions = ["kerala", "tamil nadu", "delhi", "mumbai", "assam", "bihar", "bengal", "gujarat", "maharashtra", "himalaya", "uttarakhand"];
    const foundRegion = regions.find(r => text.includes(r));
    const location = foundRegion ? foundRegion.charAt(0).toUpperCase() + foundRegion.slice(1) : "India (Region Unspecified)";

    return {
        summary_en: content.substring(0, 150) + (content.length > 150 ? "..." : "") || title,
        summary_hi: "AI ऑफ़लाइन है (कीवर्ड विश्लेषण सक्रिय)",
        risk_level: risk_level,
        confidence: 0.5,
        location: location,
        is_fallback: true
    };
}
