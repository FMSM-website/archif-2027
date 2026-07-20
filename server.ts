import express from "express";
import path from "path";
import fs from "fs";
import { createServer as createViteServer } from "vite";
import { GoogleGenAI } from "@google/genai";

const PORT = 3000;
const DATA_DIR = path.join(process.cwd(), "data");
const RECORDS_FILE = path.join(DATA_DIR, "records.json");
const ACCOUNTS_FILE = path.join(DATA_DIR, "accounts.json");

// Ensure data directory exists
if (!fs.existsSync(DATA_DIR)) {
  fs.mkdirSync(DATA_DIR, { recursive: true });
}

// Ensure default files exist
if (!fs.existsSync(RECORDS_FILE)) {
  fs.writeFileSync(RECORDS_FILE, JSON.stringify([], null, 2), "utf-8");
}

const defaultAdmin = [
  {
    username: "admin",
    fullName: "مسؤول المصلحة (المدير)",
    role: "admin",
    avatar: "🏛️",
    matsaleh: "مديرية الميزانية - ورقلة",
    passwordHash: "admin"
  }
];

if (!fs.existsSync(ACCOUNTS_FILE)) {
  fs.writeFileSync(ACCOUNTS_FILE, JSON.stringify(defaultAdmin, null, 2), "utf-8");
}

// Initialize Gemini safely, check for API key first
let ai: GoogleGenAI | null = null;
function getGeminiClient() {
  if (!ai) {
    const apiKey = process.env.GEMINI_API_KEY;
    if (!apiKey) {
      console.warn("GEMINI_API_KEY environment variable is not defined!");
      return null;
    }
    ai = new GoogleGenAI({
      apiKey,
      httpOptions: {
        headers: {
          'User-Agent': 'aistudio-build',
        }
      }
    });
  }
  return ai;
}

async function startServer() {
  const app = express();

  // Allow parsing JSON requests
  app.use(express.json({ limit: "50mb" }));

  // CORS headers for LAN clients
  app.use((req, res, next) => {
    res.setHeader("Access-Control-Allow-Origin", "*");
    res.setHeader("Access-Control-Allow-Methods", "GET, POST, OPTIONS, PUT, PATCH, DELETE");
    res.setHeader("Access-Control-Allow-Headers", "X-Requested-With,content-type");
    next();
  });

  // --- API Endpoints ---
  
  // Status check
  app.get("/api/status", (req, res) => {
    res.json({ 
      status: "ok", 
      mode: "lan_server",
      time: new Date().toISOString()
    });
  });

  // API endpoint for OCR/Document text extraction using Gemini
  app.post("/api/archive/ocr", async (req, res) => {
    try {
      const { fileBase64, mimeType } = req.body;
      if (!fileBase64) {
        return res.status(400).json({ error: "No file data provided." });
      }

      const client = getGeminiClient();
      if (!client) {
        return res.status(503).json({ 
          error: "لم يتم تكوين مفتاح Gemini API. يرجى إضافته في الإعدادات." 
        });
      }

      // Strip data uri scheme if present
      let cleanBase64 = fileBase64;
      if (fileBase64.includes(";base64,")) {
        cleanBase64 = fileBase64.split(";base64,")[1];
      }

      console.log(`[INFO] Sending document to Gemini for OCR extraction (${mimeType})...`);

      const response = await client.models.generateContent({
        model: "gemini-3.5-flash",
        contents: [
          {
            inlineData: {
              mimeType: mimeType || "image/jpeg",
              data: cleanBase64,
            },
          },
          "Extract all text, table content, names, dates, amounts, reference numbers, and administrative details written inside this scanned document in Arabic (Algerian budget / administration context) so that it can be stored as searchable metadata. Focus on keeping the layout of information clean and easy to search. Output ONLY the extracted text clearly and completely without adding any extra polite phrases or introductory remarks.",
        ],
      });

      const extractedText = response.text || "";
      console.log(`[INFO] Successfully extracted ${extractedText.length} characters of text using Gemini.`);
      res.json({ success: true, text: extractedText });
    } catch (error: any) {
      console.error("Error during Gemini OCR:", error);
      res.status(500).json({ error: error?.message || "فشل في معالجة المستند واستخراج النصوص منه باستخدام الذكاء الاصطناعي." });
    }
  });

  // Get all archive records
  app.get("/api/records", (req, res) => {
    try {
      if (fs.existsSync(RECORDS_FILE)) {
        const data = fs.readFileSync(RECORDS_FILE, "utf-8");
        return res.json(JSON.parse(data));
      }
      res.json([]);
    } catch (error) {
      console.error("Error reading records file:", error);
      res.status(500).json({ error: "Failed to read records database." });
    }
  });

  // Save all archive records (overwrite/sync)
  app.post("/api/records/save", (req, res) => {
    try {
      const records = req.body;
      if (!Array.isArray(records)) {
        return res.status(400).json({ error: "Invalid records format. Must be an array." });
      }
      fs.writeFileSync(RECORDS_FILE, JSON.stringify(records, null, 2), "utf-8");
      res.json({ success: true, count: records.length });
    } catch (error) {
      console.error("Error writing records file:", error);
      res.status(500).json({ error: "Failed to save records." });
    }
  });

  // Get archivist accounts
  app.get("/api/accounts", (req, res) => {
    try {
      if (fs.existsSync(ACCOUNTS_FILE)) {
        const data = fs.readFileSync(ACCOUNTS_FILE, "utf-8");
        return res.json(JSON.parse(data));
      }
      res.json(defaultAdmin);
    } catch (error) {
      console.error("Error reading accounts file:", error);
      res.status(500).json({ error: "Failed to read accounts database." });
    }
  });

  // Save archivist accounts (overwrite/sync)
  app.post("/api/accounts/save", (req, res) => {
    try {
      const accounts = req.body;
      if (!Array.isArray(accounts)) {
        return res.status(400).json({ error: "Invalid accounts format. Must be an array." });
      }
      fs.writeFileSync(ACCOUNTS_FILE, JSON.stringify(accounts, null, 2), "utf-8");
      res.json({ success: true, count: accounts.length });
    } catch (error) {
      console.error("Error writing accounts file:", error);
      res.status(500).json({ error: "Failed to save accounts." });
    }
  });


  // Serve frontend files
  const distPath = path.join(process.cwd(), "dist");
  const hasBuild = fs.existsSync(path.join(distPath, "index.html"));
  const useStatic = process.env.NODE_ENV === "production" && hasBuild;

  console.log(`[INFO] NODE_ENV: "${process.env.NODE_ENV}"`);
  console.log(`[INFO] Production build folders present (dist/index.html): ${hasBuild}`);
  console.log(`[INFO] Server mode selected: ${useStatic ? "PRODUCTION (Static)" : "DEVELOPMENT (Vite middleware)"}`);

  if (!useStatic) {
    // Vite middleware for development
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: "spa",
    });
    app.use(vite.middlewares);
  } else {
    // Serve production build files
    app.use(express.static(distPath));
    app.get("*", (req, res) => {
      res.sendFile(path.join(distPath, "index.html"));
    });
  }

  app.listen(PORT, "0.0.0.0", () => {
    console.log(`--------------------------------------------------------`);
    console.log(`🚀 SERENE ARCHIVE CENTRAL SERVER STARTED SUCCESSFULY`);
    console.log(`🌐 LAN Server mode: ACTIVE`);
    console.log(`📍 Local access: http://localhost:${PORT}`);
    console.log(`--------------------------------------------------------`);
  });
}

startServer();
