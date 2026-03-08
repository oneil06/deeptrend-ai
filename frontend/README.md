# DeepTrend AI

AI Creator Studio powered by DeerFlow 2.0

A complete platform for content creators to discover trends, analyze viral content, generate scripts, create thumbnails, and produce video clips.

## Tech Stack

- **Frontend:** Next.js 14, TypeScript, TailwindCSS
- **AI Engine:** DeerFlow 2.0
- **Video Processing:** FFmpeg, Whisper
- **Thumbnail Generation:** Nano Banana Pro (skill)
- **Database:** Supabase (optional)

## Environment Variables

Create `.env.local`:

```env
# DeerFlow Backend
DEERFLOW_URL=http://localhost:2024

# AI Models
OPENAI_API_KEY=sk-...

# Video Processing
FFMPEG_PATH=/usr/bin/ffmpeg

# Supabase (optional)
NEXT_PUBLIC_SUPABASE_URL=...
NEXT_PUBLIC_SUPABASE_ANON_KEY=...
```

## Development

```bash
# Start DeerFlow (separate terminal)
cd deer-flow && make docker-start

# Start Next.js
npm run dev
```

## Features

- Dashboard with Trending Feed
- Research & Trend Discovery
- Viral Analysis
- Script Studio
- Thumbnail Studio  
- Clip Studio
