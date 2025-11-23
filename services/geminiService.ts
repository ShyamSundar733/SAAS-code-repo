import { GoogleGenAI, Type } from "@google/genai";
import { AdPlatform } from "../types";

// Ensure API Key is present
const API_KEY = process.env.API_KEY || '';

const ai = new GoogleGenAI({ apiKey: API_KEY });

export const generateAdCopy = async (
    productName: string,
    audience: string,
    platform: AdPlatform
): Promise<{ headline: string; body: string } | null> => {
    if (!API_KEY) {
        console.warn("Gemini API Key is missing. Returning mock data.");
        return {
            headline: `Experience the best of ${productName}`,
            body: `Attention ${audience}! Discover how ${productName} can revolutionize your workflow. Click to learn more.`
        };
    }

    try {
        const prompt = `
        You are a world-class marketing copywriter.
        Write a high-converting ad headline and primary text body for a digital ad.
        
        Product: ${productName}
        Target Audience: ${audience}
        Platform: ${platform} (Adjust tone to match this platform)
        
        Return valid JSON with 'headline' and 'body' keys.
        `;

        const response = await ai.models.generateContent({
            model: 'gemini-2.5-flash',
            contents: prompt,
            config: {
                responseMimeType: "application/json",
                responseSchema: {
                    type: Type.OBJECT,
                    properties: {
                        headline: { type: Type.STRING },
                        body: { type: Type.STRING }
                    },
                    required: ["headline", "body"]
                }
            }
        });

        const text = response.text;
        if (!text) return null;
        return JSON.parse(text);

    } catch (error) {
        console.error("Error generating ad copy:", error);
        return null;
    }
};