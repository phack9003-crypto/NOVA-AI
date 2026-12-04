
import express from "express";
import cors from "cors";
import OpenAI from "openai";

const app = express();
const port = process.env.PORT || 3000;

app.use(cors());
app.use(express.json({ limit: "1mb" }));

app.get("/", (req, res) => {
  res.json({ status: "ok", service: "NOVA AI Backend" });
});

app.post("/chat", async (req, res) => {
  try {
    const message = req.body?.message?.trim();

    if (!message) {
      return res.status(400).json({
        error: "Message is required"
      });
    }

    if (!process.env.OPENAI_API_KEY) {
      return res.status(503).json({
        error: "API key is not configured"
      });
    }

    const client = new OpenAI({
      apiKey: process.env.OPENAI_API_KEY
    });

    const response = await client.chat.completions.create({
      model: process.env.OPENAI_MODEL || "gpt-4o-mini",
      messages: [
        {
          role: "system",
          content: "You are NOVA AI. Reply in the same language as the user. Use natural Bengali when the user writes in Bengali."
        },
        {
          role: "user",
          content: message
        }
      ]
    });

    res.json({
      reply: response.choices[0].message.content || "কোনো উত্তর পাওয়া যায়নি।"
    });

  } catch (error) {
    console.error("NOVA AI Error:", error.message);
    res.status(500).json({
      error: "AI request failed"
    });
  }
});

app.listen(port, () => {
  console.log("NOVA AI Backend running on port " + port);
});
