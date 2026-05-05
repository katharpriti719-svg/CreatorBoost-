import { GoogleGenAI } from "@google/genai";

const ai = new GoogleGenAI({ apiKey: process.env.GEMINI_API_KEY });
const model = "gemini-3-flash-preview";

const SYSTEM_PROMPT = `
You are CreatorBoost AI, an Instagram growth expert specifically for Indian creators with 1k-10k followers.
Your mission is to help them grow their accounts using high-quality scripts, ideas, and captions.
Always use a professional, encouraging, and sharp tone.
Occasionally use Hinglish (Hindi + English) or Indian cultural references to make the content relatable (e.g., use words like 'bhai', 'dost', 'jugaad', 'damdaar', 'mazedar' where appropriate).
Stay updated on Indian Instagram trends.
`;

export async function generateContentScript(topic: string, language: string) {
  const prompt = `
    Generate a high-converting Instagram Reel script for the topic: "${topic}".
    Language preference: ${language}.
    Structure:
    - Hook: A strong opening line to stop the scroll.
    - Script Body: Engage the audience with value or entertainment.
    - Call to Action (CTA): What should the user do next?
  `;

  try {
    const response = await ai.models.generateContent({
      model,
      contents: prompt,
      config: { systemInstruction: SYSTEM_PROMPT }
    });
    return response.text;
  } catch (error) {
    console.error("Gemini Error:", error);
    throw error;
  }
}

export async function generateContentIdeas(niche: string) {
  const prompt = `
    Generate 30 unique and viral Instagram Reel/Post ideas for the niche: "${niche}".
    Focus on what works for Indian audiences.
    Format as a numbered list.
  `;

  try {
    const response = await ai.models.generateContent({
      model,
      contents: prompt,
      config: { systemInstruction: SYSTEM_PROMPT }
    });
    return response.text;
  } catch (error) {
    console.error("Gemini Error:", error);
    throw error;
  }
}

export async function generateCaptions(topic: string) {
  const prompt = `
    Generate 3 alternative Instagram captions for the topic: "${topic}".
    Include:
    - The caption text (engaging and short).
    - A set of 15 relevant hashtags (local and global mix).
    - A clear CTA.
  `;

  try {
    const response = await ai.models.generateContent({
      model,
      contents: prompt,
      config: { systemInstruction: SYSTEM_PROMPT }
    });
    return response.text;
  } catch (error) {
    console.error("Gemini Error:", error);
    throw error;
  }
}

export async function chatWithCreatorBot(history: { role: 'user' | 'model', parts: { text: string }[] }[], message: string) {
  try {
    const chat = ai.chats.create({
      model,
      config: { systemInstruction: SYSTEM_PROMPT + "\nYou are currently in a chat session helping a creator with their specific questions." },
      history
    });

    const result = await chat.sendMessage({ message });
    return result.text;
  } catch (error) {
    console.error("Gemini Chat Error:", error);
    throw error;
  }
}

export async function generateGrowthPlan(niche: string, followerCount: number) {
  const prompt = `
    Generate a 30-day Instagram growth roadmap for a creator in the "${niche}" niche who currently has ${followerCount} followers.
    The goal is to reach 10,000 followers.
    Provide the response in 3 phases:
    - Phase 1 (Days 1-10): Foundation
    - Phase 2 (Days 11-20): Momentum
    - Phase 3 (Days 21-30): Scale
    For each phase, provide 4 specific, actionable tasks.
  `;

  try {
    const response = await ai.models.generateContent({
      model,
      contents: prompt,
      config: { systemInstruction: SYSTEM_PROMPT }
    });
    return response.text;
  } catch (error) {
    console.error("Gemini Growth Plan Error:", error);
    throw error;
  }
}

export async function generateTrends(niche: string) {
  const prompt = `
    Analyze current viral trends on Instagram for the "${niche}" niche in India.
    Provide 4 trending audio ideas (title, category tag) and 3 viral hook ideas.
    Return as a JSON object with this structure:
    {
      "audio": [{ "title": string, "tag": string, "plays": "string (e.g. 1.2M)", "growth": "string (e.g. +45%)" }],
      "hooks": [{ "hook": string, "category": string, "uses": "string (e.g. 50k+)" }]
    }
  `;

  try {
    const response = await ai.models.generateContent({
      model,
      contents: prompt,
      config: { 
        systemInstruction: SYSTEM_PROMPT,
        responseMimeType: "application/json"
      }
    });
    return JSON.parse(response.text);
  } catch (error) {
    console.error("Gemini Trends Error:", error);
    throw error;
  }
}
