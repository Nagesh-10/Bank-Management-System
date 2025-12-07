import { GoogleGenAI } from "@google/genai";
import { Transaction, User } from "../types";

const getClient = () => {
  const apiKey = process.env.API_KEY;
  if (!apiKey) {
    console.error("API Key is missing");
    return null;
  }
  return new GoogleGenAI({ apiKey });
};

export const getFinancialAdvice = async (
  user: User,
  transactions: Transaction[],
  userQuery: string
): Promise<string> => {
  const ai = getClient();
  if (!ai) return "Unable to connect to Smart Advisor at this time.";

  const recentTransactions = transactions.slice(0, 20); // Last 20 for context
  
  const systemPrompt = `
    You are a Smart Financial Advisor for a banking app called 'Smart Bank'. 
    You are helpful, professional, and concise.
    
    User Context:
    Name: ${user.name}
    Current Balance: $${user.balance.toFixed(2)}
    Recent Transactions: ${JSON.stringify(recentTransactions)}

    Analyze the user's spending habits or answer their specific financial questions based on this data.
    If the user asks for advice, provide actionable tips.
    Keep the response under 150 words unless detailed analysis is requested.
  `;

  try {
    const response = await ai.models.generateContent({
      model: 'gemini-2.5-flash',
      contents: userQuery,
      config: {
        systemInstruction: systemPrompt,
      }
    });
    return response.text || "I couldn't generate a response at this time.";
  } catch (error) {
    console.error("Gemini API Error:", error);
    return "Sorry, I'm having trouble analyzing your data right now.";
  }
};