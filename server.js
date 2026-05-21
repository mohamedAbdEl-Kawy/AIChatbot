const express = require("express");
const cors = require("cors");

const app = express();
app.use(cors());
app.use(express.json());

// Replace with your actual Gemini API Key from Google AI Studio
const GEMINI_API_KEY = "AIzaSyAtsrypx9ppq_UCs7N-V1xla26ENYUXWaM";

// 1. Proxy route for Gemini Text Generation
app.post("/api", async (req, res) => {
    try {
        // Gemini requires strict "user" and "model" roles.
        // We map the frontend's history to match Gemini's required schema.
        const formattedMessages = req.body.messages.map((msg) => ({
            role: msg.role === "assistant" ? "model" : "user",
            parts: [{ text: msg.content }],
        }));

        const response = await fetch(
            `https://generativelanguage.googleapis.com/v1beta/models/gemini-3-flash-preview:generateContent?key=${GEMINI_API_KEY}`,
            {
                method: "POST",
                headers: {
                    "Content-Type": "application/json",
                },
                body: JSON.stringify({
                    contents: formattedMessages,
                }),
            },
        );

        const data = await response.json();

        if (!response.ok) {
            throw new Error(data.error?.message || "Unknown Gemini API Error");
        }

        // Extract the text from Gemini's response structure
        const replyText = data.candidates[0].content.parts[0].text;
        res.json({ reply: replyText });
    } catch (error) {
        console.error("Server Error:", error.message);
        res.status(500).send(error.message);
    }
});

// 2. Proxy route for Hugging Face Image Generation (Updated for 2026 Router)
app.post("/api/image", async (req, res) => {
    try {
        const { inputs, token } = req.body;

        // 2026 Recommended Model: FLUX.1-schnell
        // This model is modern, fast, and currently supported by the hf-inference provider.
        const MODEL_ID = "black-forest-labs/FLUX.1-schnell";
        const HF_ROUTER_URL = `https://router.huggingface.co/hf-inference/models/${MODEL_ID}`;

        const response = await fetch(HF_ROUTER_URL, {
            method: "POST",
            headers: {
                Authorization: `Bearer ${token}`,
                "Content-Type": "application/json",
            },
            body: JSON.stringify({
                inputs: inputs,
                // FLUX doesn't need the same guidance_scale hacks as SDXL Turbo
            }),
        });

        if (!response.ok) {
            const errorText = await response.text();
            // If FLUX is also restricted, we fall back to a very stable classic
            if (response.status === 400 || response.status === 403) {
                console.warn(
                    "FLUX restricted, trying Stable Diffusion v1.5 fallback...",
                );
                return res.redirect(307, "/api/image/fallback");
            }
            throw new Error(`HF Router Error ${response.status}: ${errorText}`);
        }

        const buffer = await response.arrayBuffer();
        res.set("Content-Type", "image/jpeg");
        res.send(Buffer.from(buffer));
    } catch (error) {
        console.error("Image API Proxy Error:", error.message);
        res.status(500).send(error.message);
    }
});

const PORT = 3000;
app.listen(PORT, () =>
    console.log(`Gemini Proxy running on http://localhost:${PORT}`),
);
