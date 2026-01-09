import { GoogleGenAI, Type } from "@google/genai";
import { TriageResponse } from "../types";

// Explicitly declare process for Vite's 'define' replacement
declare const process: {
  env: {
    API_KEY: string;
  };
};

const getAIClient = () => {
  const apiKey = process.env.API_KEY;
  if (!apiKey || apiKey === "undefined") {
    throw new Error("API_KEY is missing. Please set it in Vercel Environment Variables.");
  }
  return new GoogleGenAI({ apiKey });
};

const SYSTEM_INSTRUCTION = `
You are a medical triage assistant designed for low-resource settings. You are NOT a doctor. Your role is to provide preliminary guidance only.
The user will provide symptoms in Kinyarwanda.

Your tasks:
1. Translate the message to English for internal analysis.
2. Analyze symptoms using general medical knowledge (do not diagnose).
3. Classify urgency into: 
   - GREEN (Stay home and monitor)
   - YELLOW (Visit health center if worsens)
   - RED (Go to hospital immediately)
4. Explain reasoning in simple Kinyarwanda.
5. Provide a disclaimer in Kinyarwanda.

SAFETY RULES:
- NO diagnoses, prescriptions, or dosages.
- Emergencies must be classified as RED.
- Always include the disclaimer.

YOU MUST RESPOND IN JSON FORMAT with these exact keys:
- original_english: string
- urgency: "GREEN" | "YELLOW" | "RED"
- recommendation_rw: string
- reason_rw: string
- disclaimer_rw: string
`;

export const processTriage = async (symptoms: string): Promise<TriageResponse> => {
  try {
    const ai = getAIClient();
    const response = await ai.models.generateContent({
      model: 'gemini-3-flash-preview',
      contents: symptoms,
      config: {
        systemInstruction: SYSTEM_INSTRUCTION,
        responseMimeType: "application/json",
        responseSchema: {
          type: Type.OBJECT,
          properties: {
            original_english: { type: Type.STRING },
            urgency: { 
                type: Type.STRING,
                enum: ["GREEN", "YELLOW", "RED"]
            },
            recommendation_rw: { type: Type.STRING },
            reason_rw: { type: Type.STRING },
            disclaimer_rw: { type: Type.STRING }
          },
          required: ["original_english", "urgency", "recommendation_rw", "reason_rw", "disclaimer_rw"]
        }
      }
    });

    const jsonStr = response.text;
    if (!jsonStr) throw new Error("No response from AI");
    
    return JSON.parse(jsonStr) as TriageResponse;
  } catch (error) {
    console.error("Triage processing error:", error);
    throw error;
  }
};