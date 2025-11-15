import { GoogleGenerativeAI } from "@google/generative-ai";
import cors from "cors";
import dotenv from "dotenv";
import express from "express";

dotenv.config();

const app = express();
app.use(express.json());

app.use(
  cors({
    origin: "http://localhost:5173",
    methods: ["GET", "POST", "OPTIONS"],
    allowedHeaders: ["Content-Type", "Authorization"],
  })
);

const PORT = process.env.PORT || 5000;

app.post("/api/chat", async (req, res) => {
  try {
    const { messages } = req.body;
    
    let GEMINI_API_KEY = process.env.GEMINI_API_KEY;
    
    const authHeader = req.headers.authorization;
    if (authHeader && authHeader.startsWith("Bearer ")) {
      GEMINI_API_KEY = authHeader.substring(7);
    }

    if (!GEMINI_API_KEY) {
      console.log(" API key missing");
      return res.status(500).json({ error: "API key missing" });
    }

    console.log("✅ API Key found");
    console.log("📨 Messages received:", messages.length);

    const genAI = new GoogleGenerativeAI(GEMINI_API_KEY);
    

    const model = genAI.getGenerativeModel({ 
      model: "gemini-2.5-flash"  
    });

    const conversationHistory = messages.map(msg => 
      `${msg.role === 'user' ? 'User' : 'Assistant'}: ${msg.content}`
    ).join('\n\n');

    const lastMessage = messages[messages.length - 1].content;
    const prompt = messages.length > 1 
      ? `Previous conversation:\n${conversationHistory}\n\nRespond to the latest message.`
      : lastMessage;

    console.log(" Sending to Gemini 2.5 Flash...");

    const result = await model.generateContent(prompt);
    const response = await result.response;
    const text = response.text();

    console.log(" SUCCESS! Response received from Gemini 2.5");

    res.json({ message: text });

  } catch (error) {
    console.error(" Error details:", error.message);
    res.status(500).json({ 
      error: error.message || "Failed to generate response"
    });
  }
});

app.listen(PORT, () => {
  console.log(`Server running on http://localhost:5000`);
  console.log(` Ready to receive requests...`);
  console.log(` Using Gemini 2.5 Flash model`);
});