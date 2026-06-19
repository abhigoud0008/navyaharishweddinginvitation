import express from "express";
import path from "path";
import fs from "fs";
import { createServer as createViteServer } from "vite";

const PORT = 3000;

interface Wish {
  id: string;
  name: string;
  message: string;
  category: string; // "Wedding Blessing" | "Wisdom" | "Cheers" | "Poem"
  timestamp: string;
}

interface RSVP {
  name: string;
  email: string;
  attending: string; // "yes" | "no"
  guests: number;
  diet: string; // "Veg" | "Non-Veg" | "Jain" | "No preference"
  events: string[]; // ["engagement", "mehendi", "haldi", "sangeet", "wedding", "reception"]
  message?: string;
  timestamp: string;
}

// Seed data
const defaultWishes: Wish[] = [
  {
    id: "1",
    name: "Uncle Rajesh & Aunt Sunita",
    message: "May your love grow stronger with each passing day. A grand and wonderful celebration awaits at the stunning Palakurthy SLN Function Hall! Our warmest blessings.",
    category: "Wedding Blessing",
    timestamp: "2026-06-19T08:30:00Z"
  }
];

const DATA_DIR = path.join(process.cwd(), "src", "data");
const WISHES_FILE = path.join(DATA_DIR, "wishes.json");
const RSVPS_FILE = path.join(DATA_DIR, "rsvps.json");

// Ensure data directory exists
if (!fs.existsSync(DATA_DIR)) {
  fs.mkdirSync(DATA_DIR, { recursive: true });
}

// Helper to read database
function readWishes(): Wish[] {
  try {
    if (fs.existsSync(WISHES_FILE)) {
      const data = fs.readFileSync(WISHES_FILE, "utf-8");
      return JSON.parse(data);
    }
  } catch (err) {
    console.error("Error reading wishes file, falling back to memory:", err);
  }
  // Initialize with seed data
  try {
    fs.writeFileSync(WISHES_FILE, JSON.stringify(defaultWishes, null, 2));
  } catch (err) {
    console.error("Error writing default wishes to disk:", err);
  }
  return defaultWishes;
}

function writeWishes(wishes: Wish[]) {
  try {
    fs.writeFileSync(WISHES_FILE, JSON.stringify(wishes, null, 2));
  } catch (err) {
    console.error("Error storing wishes to disk:", err);
  }
}

function readRSVPs(): RSVP[] {
  try {
    if (fs.existsSync(RSVPS_FILE)) {
      const data = fs.readFileSync(RSVPS_FILE, "utf-8");
      return JSON.parse(data);
    }
  } catch (err) {
    console.error("Error reading RSVPs file, falling back to memory:", err);
  }
  return [];
}

function writeRSVPs(rsvps: RSVP[]) {
  try {
    fs.writeFileSync(RSVPS_FILE, JSON.stringify(rsvps, null, 2));
  } catch (err) {
    console.error("Error storing RSVPs to disk:", err);
  }
}

async function startServer() {
  const app = express();
  app.use(express.json());

  // API Endpoints
  app.get("/api/wishes", (req, res) => {
    const wishes = readWishes();
    res.json(wishes);
  });

  app.post("/api/wishes", (req, res) => {
    const { name, message, category } = req.body;
    
    if (!name || !message || !category) {
      return res.status(400).json({ error: "Missing required fields: name, message, category" });
    }

    const wishes = readWishes();
    const newWish: Wish = {
      id: Math.random().toString(36).substring(2, 9),
      name: String(name).trim(),
      message: String(message).trim(),
      category: String(category).trim(),
      timestamp: new Date().toISOString()
    };

    wishes.unshift(newWish); // Newest wishes first
    writeWishes(wishes);
    res.status(201).json(newWish);
  });

  app.post("/api/rsvp", (req, res) => {
    const { name, email, attending, guests, diet, events, message } = req.body;

    if (!name || !email || !attending) {
      return res.status(400).json({ error: "Missing required fields: name, email, attending" });
    }

    const rsvps = readRSVPs();
    const newRSVP: RSVP = {
      name: String(name).trim(),
      email: String(email).trim().toLowerCase(),
      attending: String(attending),
      guests: Number(guests) || 1,
      diet: String(diet || "No preference"),
      events: Array.isArray(events) ? events : [],
      message: message ? String(message).trim() : undefined,
      timestamp: new Date().toISOString()
    };

    // Update existing RSVP if same email, else push
    const existingIndex = rsvps.findIndex(r => r.email === newRSVP.email);
    if (existingIndex > -1) {
      rsvps[existingIndex] = newRSVP;
    } else {
      rsvps.push(newRSVP);
    }

    writeRSVPs(rsvps);
    res.status(201).json({ success: true, rsvp: newRSVP });
  });

  // Admin endpoint to check RSVP count (strictly client-side display for the couple)
  app.get("/api/rsvps/stats", (req, res) => {
    const rsvps = readRSVPs();
    const totalAttendingGuests = rsvps
      .filter(r => r.attending === "yes")
      .reduce((sum, r) => sum + r.guests, 0);
    const totalRSVPDCount = rsvps.length;

    res.json({
      totalResponses: totalRSVPDCount,
      attendingGuests: totalAttendingGuests,
      dietStats: {
        Veg: rsvps.filter(r => r.diet === "Veg").length,
        NonVeg: rsvps.filter(r => r.diet === "Non-Veg").length,
        Jain: rsvps.filter(r => r.diet === "Jain").length,
        NoPreference: rsvps.filter(r => r.diet === "No preference").length
      }
    });
  });

  // Serve static assets or mount Vite dev server middleware
  if (process.env.NODE_ENV !== "production") {
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: "spa"
    });
    app.use(vite.middlewares);
  } else {
    const distPath = path.join(process.cwd(), "dist");
    app.use(express.static(distPath));
    app.get("*all", (req, res) => {
      res.sendFile(path.join(distPath, "index.html"));
    });
  }

  app.listen(PORT, "0.0.0.0", () => {
    console.log(`[RoyalWedding] Server running on http://0.0.0.0:${PORT}`);
  });
}

startServer().catch(err => {
  console.error("Critical server bootstrap failure:", err);
});
