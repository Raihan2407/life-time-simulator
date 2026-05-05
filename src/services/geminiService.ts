import { GoogleGenAI } from "@google/genai";
import { Goal, UserStats } from "../types";

const ai = new GoogleGenAI({ apiKey: import.meta.env.VITE_GEMINI_API_KEY || '' });

export async function getGoalInsight(goal: string, targetAge: number, user: UserStats): Promise<string> {
  const prompt = `Goal: "${goal}"
Target Age: ${targetAge}
User Current Age: ${user.currentAge}

As a supportive, insightful, and practical life mentor, provide a brief suggestion or explanation for this milestone. 
Address the realism, provide preparation steps, and mention possible challenges. 
Keep the tone encouraging. Response should be 2-3 sentences max.`;

  try {
    const response = await ai.models.generateContent({
      model: "gemini-3-flash-preview",
      contents: prompt,
      config: {
        maxOutputTokens: 150,
        temperature: 0.7,
      }
    });

    return response.text || "You've got this! Start planning today to make this dream a reality.";
  } catch (error) {
    console.error("Gemini Error:", error);
    return "Great goal! Focus on small, consistent steps to reach this milestone at age " + targetAge + ".";
  }
}

export async function getGeneralMentorship(goals: Goal[], user: UserStats): Promise<string> {
  if (goals.length === 0) return "Start by adding some life goals to see your future timeline!";

  const goalSummary = goals.map(g => `- ${g.title} at age ${g.targetAge}`).join("\n");
  const prompt = `Current Age: ${user.currentAge}
Life Goals:
${goalSummary}

As an AI Life Mentor, give a brief (3-4 sentence) summary of this person's life trajectory. 
Is it balanced? What should they focus on in their next 5 years? 
Provide practical and supportive advice.`;

  try {
    const response = await ai.models.generateContent({
      model: "gemini-3-flash-preview",
      contents: prompt,
      config: {
        maxOutputTokens: 250,
        temperature: 0.7,
      }
    });

    return response.text || "Your timeline shows a clear vision. Keep adjusting and reflecting as you grow!";
  } catch (error) {
    console.error("Gemini Error:", error);
    return "Your path is unique. Focus on the goals that bring you the most purpose and joy.";
  }
}
