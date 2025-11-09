import { GoogleGenAI } from "@google/genai";

const API_KEY = process.env.API_KEY;

if (!API_KEY) {
  console.warn("API_KEY environment variable not set. AI features will not work.");
}

const ai = new GoogleGenAI({ apiKey: API_KEY });

export const getGrammarCorrection = async (text: string): Promise<string> => {
  if (!API_KEY) {
    return "API Key not configured. Please set the API_KEY environment variable.";
  }

  try {
    const response = await ai.models.generateContent({
      model: 'gemini-2.5-flash',
      contents: `You are an expert English teacher. Your student is learning English. 
      Analyze the following sentence for grammar, spelling, and style. 
      1. If the sentence is grammatically correct, praise the student and say "The sentence is correct!".
      2. If the sentence has errors, provide a corrected version.
      3. Briefly and clearly explain the corrections in a simple, encouraging tone. Use Vietnamese for the explanation.
      
      Sentence: "${text}"
      `,
    });

    return response.text;
  } catch (error) {
    console.error("Error calling Gemini API for correction:", error);
    if (error instanceof Error) {
        return `An error occurred while contacting the AI model: ${error.message}`;
    }
    return "An unknown error occurred while contacting the AI model.";
  }
};


export const getAIConversationResponse = async (
    history: { role: string, parts: { text: string }[] }[], 
    newMessage: string
): Promise<string> => {
  if (!API_KEY) {
    return "API Key is not configured.";
  }
  
  try {
    const chat = ai.chats.create({
        model: 'gemini-2.5-flash',
        config: {
            systemInstruction: "You are a friendly and patient English tutor. Keep your responses concise and encouraging. Help the user practice their conversational English.",
        },
        history: history,
    });
    
    const response = await chat.sendMessage({ message: newMessage });

    return response.text;

  } catch (error) {
    console.error("Error calling Gemini API for conversation:", error);
    if (error instanceof Error) {
        return `Sorry, I encountered an error: ${error.message}`;
    }
    return "Sorry, I'm having trouble connecting right now.";
  }
};
