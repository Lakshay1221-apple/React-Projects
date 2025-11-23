import { GoogleGenerativeAI } from "@google/generative-ai";

const genAI = new GoogleGenerativeAI(import.meta.env.VITE_GEMINI_API_KEY);

// Store chat history in memory
let chatHistory = [];

// Start chat
export const startChat = () => {
  chatHistory = [];
  console.log("Chat started");
};

// Send user message
export const sendMessage = async (userMessage) => {
  try {
    if (chatHistory.length === 0) startChat();

    // FIXED — Wrap message in parts:[{text:""}]
    chatHistory.push({
      role: "user",
      parts: [{ text: userMessage }]
    });

    const model = genAI.getGenerativeModel({
      model: "gemini-2.5-flash",
      systemInstruction: "You are a helpful and friendly assistant.",
    });

    const result = await model.generateContent({
      contents: chatHistory,
    });

    const text = result.response.text();

    // FIXED — Save model response
    chatHistory.push({
      role: "model",
      parts: [{ text }]
    });

    return text;
  } catch (err) {
    console.error(" Error:", err);
    throw err;
  }
};
