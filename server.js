import express from "express";
import fetch from "node-fetch";
import cors from "cors";

const app = express();
app.use(cors());
app.use(express.json());

const OPENAI_API_KEY = process.env.OPENAI_API_KEY; // set this in Render's Environment

app.get("/", (_req, res) => {
  res.type("text/plain").send("PromptSmith backend is running. POST /generate");
});

app.post("/generate", async (req, res) => {
  const { reference, notes } = req.body || {};

  const systemPrompt = `You are a music prompt generator.
Take any song or band reference and describe its sound neutrally, without using artist names.
Always return two prompts clearly labeled:
[SHORT] (≈200 characters) and [LONG] (≈1000 characters max).
Formatting rules:
- Use [brackets] for non-lyrical blocks (e.g. [808 INSTRUMENTAL BREAK]).
- Use (parentheses) for spoken SFX (e.g. (Pop Pop Pop)).
- Do not mention artist names in the output.`;

  const userPrompt = `Song reference: ${reference || "none"}
Extra notes: ${notes || "none"}`;

  try {
    const response = await fetch("https://api.openai.com/v1/chat/completions", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        "Authorization": `Bearer ${OPENAI_API_KEY}`,
      },
      body: JSON.stringify({
        model: "gpt-4o-mini",
        messages: [
          { role: "system", content: systemPrompt },
          { role: "user", content: userPrompt }
        ]
      })
    });

    if (!response.ok) {
      const errTxt = await response.text();
      return res.status(500).json({ error: "OpenAI error", detail: errTxt });
    }

    const data = await response.json();
    const text = data?.choices?.[0]?.message?.content || "";
    res.json({ result: text });
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: "Something went wrong." });
  }
});

app.listen(3000, () => console.log("Server running at http://localhost:3000"));
