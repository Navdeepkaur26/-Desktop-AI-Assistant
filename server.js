const express = require("express");
const cors = require("cors");
require("dotenv").config();

const { GoogleGenAI } = require("@google/genai");

const app = express();

app.use(cors());
app.use(express.json());
app.use(express.static(__dirname));

const ai = new GoogleGenAI({
    apiKey: process.env.GEMINI_API_KEY
});

app.get("/", (req, res) => {
    res.send("AI Assistant Backend is running 🚀");
});

app.post("/chat", async (req, res) => {

    console.log("CHAT REQUEST:", req.body);

    try {
        const userMessage = req.body.message;

        if (!userMessage) {
            return res.status(400).json({
                reply: "Please enter a message."
            });
        }

        const response = await ai.models.generateContent({
            model: "gemini-3.6-flash",
            contents: userMessage
        });

        console.log("AI RESPONSE RECEIVED ✅");

        res.json({
            reply: response.text
        });

    } catch (error) {

        console.error("AI ERROR:", error);

        res.status(500).json({
            reply: "AI response nahi aa rahi. Please check the server terminal."
        });
    }
});

const PORT = 3000;

app.listen(PORT, () => {
    console.log(`Server running at http://localhost:${PORT}`);
});
