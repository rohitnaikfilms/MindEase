
import { GoogleGenAI, Type } from "@google/genai";
import { JournalEntry } from "../types";

const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });

export async function generateReflection(journalContent: string): Promise<string> {
  try {
    const response = await ai.models.generateContent({
      model: "gemini-3-flash-preview",
      contents: `Provide a gentle, supportive, and non-judgmental one-sentence reflection on the following journal entry. Do not diagnose or offer medical advice. Just mirror the emotion warmly. Entry: "${journalContent}"`,
      config: {
        maxOutputTokens: 100,
        temperature: 0.7,
      },
    });
    return response.text || "Thank you for sharing your thoughts.";
  } catch (error) {
    console.error("Gemini Error:", error);
    return "Your reflection is safe here.";
  }
}

export async function getMoodPrompt(mood: string): Promise<string> {
  try {
    const response = await ai.models.generateContent({
      model: "gemini-3-flash-preview",
      contents: `The user is feeling "${mood}". Provide a single, open-ended, non-pressuring writing prompt to help them reflect. Max 15 words.`,
      config: {
        maxOutputTokens: 50,
      },
    });
    return response.text || "What's on your mind today?";
  } catch {
    return "Tell me a bit more about how you're feeling...";
  }
}

export async function generateWeeklyReflectionSummary(entries: JournalEntry[]): Promise<string> {
  if (entries.length === 0) return "Not enough reflections to generate a summary yet. Keep sharing your thoughts.";
  
  const joinedContent = entries.map(e => e.content).join("\n---\n");
  
  try {
    const response = await ai.models.generateContent({
      model: "gemini-3-pro-preview",
      contents: `You are a supportive, calm assistant. Summarize the recurring emotional themes and growth moments from the following journal entries from this past week. 
      Use warm, human, non-clinical language. Do NOT use diagnostic terms (like 'depression', 'anxiety disorder').
      Focus on what the user noticed about themselves. 
      Limit to 2-3 short, gentle paragraphs. 
      Disclaimer: "This summary is for personal reflection and is not a substitute for professional therapy or medical advice."
      
      Entries:
      ${joinedContent}`,
      config: {
        temperature: 0.8,
      },
    });
    return response.text || "I've been holding space for your thoughts this week.";
  } catch (error) {
    console.error("Gemini Weekly Error:", error);
    return "I couldn't gather your reflections this week, but your journey continues beautifully.";
  }
}
