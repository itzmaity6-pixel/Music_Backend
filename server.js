import express from "express";
import dotenv from "dotenv";
import cors from "cors";
import { createClient } from "@supabase/supabase-js";

dotenv.config();

const app = express();
app.use(cors());
app.use(express.json());

// Supabase setup
const supabase = createClient(
  process.env.SUPABASE_URL,
  process.env.SUPABASE_ANON_KEY
);
const BUCKET = process.env.SUPABASE_BUCKET || "public-songs";

// Home Route
app.get("/", (req, res) => {
  res.send("🎵 Free Music Streaming API is running!");
});

// Get all tracks
app.get("/api/v1/tracks", async (req, res) => {
  try {
    const { data, error } = await supabase
      .from("tracks")
      .select("id, title, artist, duration, storage_path, album_art")
      .order("id");

    if (error) throw error;

    const tracks = data.map((t) => ({
      id: t.id,
      title: t.title,
      artist: t.artist,
      duration: t.duration,
      album_art: t.album_art,
      url: supabase.storage.from(BUCKET).getPublicUrl(t.storage_path).publicURL,
    }));

    res.json(tracks);
  } catch (err) {
    console.error("❌ Error fetching tracks:", err);
    res.status(500).json({ error: "Failed to fetch tracks" });
  }
});

// Get single track by ID
app.get("/api/v1/tracks/:id", async (req, res) => {
  const { id } = req.params;
  try {
    const { data, error } = await supabase
      .from("tracks")
      .select("*")
      .eq("id", id)
      .single();

    if (error || !data) return res.status(404).json({ error: "Track not found" });

    const track = {
      ...data,
      url: supabase.storage.from(BUCKET).getPublicUrl(data.storage_path).publicURL,
    };

    res.json(track);
  } catch (err) {
    console.error("❌ Error fetching track:", err);
    res.status(500).json({ error: "Failed to fetch track" });
  }
});

const PORT = process.env.PORT || 5000;
app.listen(PORT, () =>
  console.log(`✅ Backend running on port ${PORT}`)
);
