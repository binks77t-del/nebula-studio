import express from "express";
import { fal } from "@fal-ai/client";
import dotenv from "dotenv";
import path from "path";
import { fileURLToPath } from "url";

dotenv.config();
const app = express();
const __dirname = path.dirname(fileURLToPath(import.meta.url));
app.use(express.json({ limit: "1mb" }));
app.use(express.static(path.join(__dirname, "public")));

app.post("/api/generate", async (req, res) => {
  try {
    if (!process.env.FAL_KEY) {
      return res.status(503).json({ error: "Le moteur IA n'est pas configuré. Ajoute ta clé FAL_KEY dans le fichier .env du serveur." });
    }
    const { prompt, aspect_ratio = "16:9", duration = 5, resolution = "4k" } = req.body ?? {};
    if (typeof prompt !== "string" || !prompt.trim()) return res.status(400).json({ error: "Le prompt est obligatoire." });
    if (prompt.length > 2500) return res.status(400).json({ error: "Prompt trop long (2500 caractères maximum)." });
    const allowedRatios = ["16:9", "9:16", "1:1", "4:3", "3:4", "21:9"];
    const allowedRes = ["720p", "1080p", "4k"];
    const seconds = Number(duration);
    if (!allowedRatios.includes(aspect_ratio) || !allowedRes.includes(resolution) || !Number.isInteger(seconds) || seconds < 3 || seconds > 30) {
      return res.status(400).json({ error: "Paramètres vidéo invalides." });
    }
    const result = await fal.subscribe("kling/v4/text-to-video", {
      input: { prompt: prompt.trim(), aspect_ratio, duration: seconds, resolution },
      logs: false
    });
    const videoUrl = result?.data?.video?.url;
    if (!videoUrl) throw new Error("Aucune URL vidéo reçue du fournisseur.");
    res.json({ videoUrl, requestId: result.requestId });
  } catch (error) {
    console.error("Video generation error:", error);
    res.status(500).json({ error: error?.message || "Erreur du fournisseur IA." });
  }
});

const port = process.env.PORT || 3000;
app.listen(port, () => console.log(`NEBULA prêt sur http://localhost:${port}`));
