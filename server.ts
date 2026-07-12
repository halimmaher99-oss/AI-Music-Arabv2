import express from "express";
import path from "path";
import { createServer as createViteServer } from "vite";
import { GoogleGenAI } from "@google/genai";
import dotenv from "dotenv";

dotenv.config();

const PORT = 3000;

// Initialize Gemini safely
const getGeminiClient = () => {
  const apiKey = process.env.GEMINI_API_KEY;
  if (!apiKey) {
    console.warn("GEMINI_API_KEY environment variable is not defined. AI features might fail.");
  }
  return new GoogleGenAI({
    apiKey: apiKey || "MOCK_KEY",
    httpOptions: {
      headers: {
        'User-Agent': 'aistudio-build',
      }
    }
  });
};

// Robust JSON parsing to sanitize unescaped literal newlines inside JSON string values
function parseRobustJson(text: string): any {
  let cleaned = text.trim();
  // Remove markdown block if present
  if (cleaned.startsWith("```json")) {
    cleaned = cleaned.substring(7);
  } else if (cleaned.startsWith("```")) {
    cleaned = cleaned.substring(3);
  }
  if (cleaned.endsWith("```")) {
    cleaned = cleaned.substring(0, cleaned.length - 3);
  }
  cleaned = cleaned.trim();

  try {
    return JSON.parse(cleaned);
  } catch (e) {
    console.warn("Standard JSON parse failed, trying to sanitize literal newlines:", e);
    try {
      let insideString = false;
      let escapeNext = false;
      let result = "";
      for (let i = 0; i < cleaned.length; i++) {
        const char = cleaned[i];
        if (escapeNext) {
          result += char;
          escapeNext = false;
          continue;
        }
        if (char === '\\') {
          result += char;
          escapeNext = true;
          continue;
        }
        if (char === '"') {
          insideString = !insideString;
          result += char;
          continue;
        }
        if (insideString && (char === '\n' || char === '\r')) {
          result += '\\n';
        } else {
          result += char;
        }
      }
      return JSON.parse(result);
    } catch (e2) {
      console.error("Robust JSON parse also failed:", e2);
      throw e;
    }
  }
}

async function startServer() {
  const app = express();
  app.use(express.json());

  // API endpoint for prompt generation
  app.post("/api/generate-prompt", async (req, res) => {
    try {
      const { genre, instruments, mood, vocals, tempo, structure, customLyrics, customNotes } = req.body;
      const ai = getGeminiClient();

      const systemPrompt = `You are an expert music production prompt engineer for AI music generators like Suno and Udio.
Your goal is to output a highly descriptive, professional music prompt in English (as AI music generators perform best with English tags and descriptions).
Also provide a beautifully formatted lyric sheet in Arabic/English and a thorough explanation in Arabic.

CRITICAL MANDATE FOR ACAPELLA: If the 'genre' contains the word 'acapella' or 'أكابيلا', you MUST absolutely exclude any musical instruments (such as oud, qanun, piano, guitar, drums, strings, synths, accordion, etc.) from BOTH the 'tags' and the 'prompt' fields. The prompt and tags must ONLY contain pure vocal elements (e.g. 'pure acapella, human vocals only, vocal harmony, multi-layered background choir, finger snaps, humming, beatboxing, mouth percussion, vocal soundscapes, strictly no instruments, no music, vocal-only'). If the user has supplied any instruments, ignore them completely for acapella and replace them with vocal harmonies.

Return your response strictly in JSON format matching the schema below:
{
  "tags": "comma-separated style tags, max 10 tags, in English, e.g., 'epic cinematic orchestra, arabic oud, strings, powerful drums, emotional, 120 bpm'",
  "prompt": "the main text prompt for Suno/Udio (up to 200 characters of high-impact descriptive tags, in English)",
  "lyrics": "structured lyrics with tags like [Intro], [Verse 1], [Chorus], [Outro], etc. in Arabic or English according to style",
  "arabicAnalysis": "a professional Arabic explanation of the musical choices, the recommended scales (like Hijaz, Bayati, Kurd, etc.), and pro-tips for the best output"
}`;

      const userPrompt = `Generate a professional Suno/Udio music prompt with the following characteristics:
- Music Genre/Style: ${genre || 'Arabic modern pop'}
- Key Instruments: ${instruments || 'oud, violin, synthesizer'}
- Mood/Emotion: ${mood || 'emotional'}
- Vocal details: ${vocals || 'male warm vocal'}
- Tempo: ${tempo || 'medium tempo'}
- Song Structure: ${structure || 'standard verse-chorus'}
- Custom Lyrics / Subject: ${customLyrics || 'emotional Arabic lyrics about hope and destiny'}
- Additional Notes: ${customNotes || 'none'}`;

      const response = await ai.models.generateContent({
        model: "gemini-3.5-flash",
        contents: userPrompt,
        config: {
          systemInstruction: systemPrompt,
          responseMimeType: "application/json",
          responseSchema: {
            type: "OBJECT",
            properties: {
              tags: { type: "STRING" },
              prompt: { type: "STRING" },
              lyrics: { type: "STRING" },
              arabicAnalysis: { type: "STRING" }
            },
            required: ["tags", "prompt", "lyrics", "arabicAnalysis"]
          }
        }
      });

      const resultText = response.text || "{}";
      res.json(parseRobustJson(resultText));
    } catch (error: any) {
      console.error("Error generating prompt:", error);
      res.status(500).json({ error: error.message || "Failed to generate prompt" });
    }
  });

  // Endpoint for lyric writing assistant
  app.post("/api/generate-lyrics", async (req, res) => {
    try {
      const { topic, style } = req.body;
      if (!topic) {
        return res.status(400).json({ error: "الرجاء كتابة فكرة أو موضوع الأغنية" });
      }

      const ai = getGeminiClient();
      const systemPrompt = `You are a professional, highly talented Arabic song lyricist and poet.
Your mission is to write beautiful, catchy, rhymed Arabic song lyrics based on the user's topic and chosen style.
CRITICAL CONSTRAINT: Do NOT include any structural labels, section tags, or brackets in the lyrics (such as [Intro], [Verse], [Chorus], [Bridge], [Outro], etc.). Do NOT include any special symbols like hyphens (-), slashes (/), or bracket characters. Only output the pure Arabic song lines. Keep the rhymes consistent, the rhythm musical, and the emotional impact high, spacing the lines beautifully with normal newlines.
Return your response strictly in JSON format matching the schema below:
{
  "title": "A creative Arabic title for the song",
  "lyrics": "The full pure Arabic lyrics, without any structural headers, section tags, brackets, hyphens, or slashes."
}`;

      const userPrompt = `Write Arabic song lyrics about the following topic: "${topic}".
Lyric Style/Genre: ${style || "Romantic & Emotional"}.
Ensure the vocabulary matches the style perfectly. Give it a beautiful flow.`;

      const response = await ai.models.generateContent({
        model: "gemini-3.5-flash",
        contents: userPrompt,
        config: {
          systemInstruction: systemPrompt,
          responseMimeType: "application/json",
          responseSchema: {
            type: "OBJECT",
            properties: {
              title: { type: "STRING" },
              lyrics: { type: "STRING" }
            },
            required: ["title", "lyrics"]
          }
        }
      });

      const resultText = response.text || "{}";
      res.json(parseRobustJson(resultText));
    } catch (error: any) {
      console.error("Error generating lyrics:", error);
      res.status(500).json({ error: error.message || "Failed to generate lyrics" });
    }
  });

  // Endpoint for random inspiration
  app.post("/api/inspire", async (req, res) => {
    try {
      const ai = getGeminiClient();
      const systemPrompt = `You are a creative Arabic music director.
Generate a completely random, highly creative concept for an Arabic or fusion song.
The concept should be extremely unique, combining traditional Arabic elements (like Oud, Qanun, Nay, Darbuka) with modern styles (like Synthwave, Cyberpunk, Cinematic Orchestra, Lo-fi, Arabic Trap, Drill, Metal, or Deep House).
Return your response strictly in JSON format matching the schema:
{
  "title": "creative Arabic title for the song concept",
  "genre": "detailed genre descriptor, in English",
  "instruments": "suggested instruments, in English",
  "mood": "emotional vibe, in Arabic and English",
  "tempo": "suggested tempo details",
  "story": "a short beautiful story or concept behind the song in Arabic",
  "samplePrompt": "the complete ready-to-use Suno prompt in English",
  "lyricsSnippet": "a 4-line highly poetic Arabic lyric snippet fitting the concept"
}`;

      const response = await ai.models.generateContent({
        model: "gemini-3.5-flash",
        contents: "Generate a creative, unique Arabic/fusion music concept.",
        config: {
          systemInstruction: systemPrompt,
          responseMimeType: "application/json",
          responseSchema: {
            type: "OBJECT",
            properties: {
              title: { type: "STRING" },
              genre: { type: "STRING" },
              instruments: { type: "STRING" },
              mood: { type: "STRING" },
              tempo: { type: "STRING" },
              story: { type: "STRING" },
              samplePrompt: { type: "STRING" },
              lyricsSnippet: { type: "STRING" }
            },
            required: ["title", "genre", "instruments", "mood", "tempo", "story", "samplePrompt", "lyricsSnippet"]
          }
        }
      });

      const resultText = response.text || "{}";
      res.json(parseRobustJson(resultText));
    } catch (error: any) {
      console.error("Error in inspiration:", error);
      res.status(500).json({ error: "Failed to generate inspiration" });
    }
  });

  // Vite middleware for development
  if (process.env.NODE_ENV !== "production") {
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: "spa",
    });
    app.use(vite.middlewares);
  } else {
    const distPath = path.join(process.cwd(), 'dist');
    app.use(express.static(distPath));
    app.get('*', (req, res) => {
      res.sendFile(path.join(distPath, 'index.html'));
    });
  }

  app.listen(PORT, "0.0.0.0", () => {
    console.log(`Server running on http://localhost:${PORT}`);
  });
}

startServer().catch((error) => {
  console.error("Error starting server:", error);
});
