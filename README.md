# Music Backend (Free) — Express + Supabase

This repo is a minimal backend for a **free** music streaming app using **Supabase** (Postgres + Storage) and **Express**.

## What it provides
- `GET /api/v1/tracks` — list of tracks with public storage URLs
- `GET /api/v1/tracks/:id` — single track metadata with public URL

No authentication, no payments — meant for prototyping with public (non-copyrighted) audio.

---

## Setup (local)

1. Install dependencies:
```bash
npm install
```

2. Create `.env` from `.env.example` and fill values from Supabase dashboard.

3. Run:
```bash
node server.js
# or for development
npx nodemon server.js
```

4. Open: `http://localhost:5000/api/v1/tracks`

---

## Supabase quick setup

1. Create a free project at https://supabase.com
2. In the Project → Database → SQL Editor, run the schema:

```sql
create table public.tracks (
  id bigserial primary key,
  title text not null,
  artist text,
  duration int,
  storage_path text not null,
  album_art text,
  created_at timestamptz default now()
);
```

3. Storage → Create bucket `public-songs` and set **Public**.
4. Upload mp3 files into `songs/` paths (e.g. `songs/sunrise_drive.mp3`).
5. Insert sample rows (SQL editor):

```sql
insert into public.tracks (title, artist, duration, storage_path, album_art)
values
('Sunrise Drive', 'A. Composer', 210, 'songs/sunrise_drive.mp3', 'https://picsum.photos/seed/sunrise/400/400'),
('City Lights', 'B. Producer', 183, 'songs/city_lights.mp3', 'https://picsum.photos/seed/city/400/400'),
('Monsoon Pyaar', 'C. Singer', 240, 'songs/monsoon_pyaar.mp3', 'https://picsum.photos/seed/monsoon/400/400');
```

---

## Deploy

- Host backend on Render / Railway / Vercel Serverless (Render is recommended for Node web services).
- Set environment variables on the platform using the values from Supabase.

---

## License
MIT
