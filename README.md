# DeepTrend AI - AI Creator Studio

A complete AI-powered creator platform for discovering trends, analyzing viral content, generating scripts, and creating video clips.

## ⚡ Quick Start

```bash
# 1. Clone the repo
git clone https://github.com/oneil06/deeptrend-ai.git
cd deeptrend-ai

# 2. Install dependencies
npm install

# 3. Set up DeerFlow (REQUIRED for AI features)
git clone https://github.com/bytedance/deer-flow.git
cd deer-flow
make config
# Edit config.yaml with your API keys
make docker-start

# 4. Start DeepTrend
cd ../deeptrend-ai
cp .env.local.example .env.local
# Edit .env.local - set DEERFLOW_URL=http://localhost:2024
npm run dev
```

## 🔧 Setup DeerFlow (Required)

DeerFlow powers all the AI features. Without it, the app will show connection errors.

```bash
# Clone DeerFlow
git clone https://github.com/bytedance/deer-flow.git
cd deer-flow

# Generate config
make config

# Edit config.yaml - add your OpenAI API key:
# models:
#   - name: gpt-4
#     api_key: $OPENAI_API_KEY

# Start DeerFlow
make docker-start

# DeerFlow will be available at http://localhost:2024
```

## 🔑 API Keys Required

Get these from:
- **OpenAI**: https://platform.openai.com/api-keys
- **YouTube**: https://console.cloud.google.com/apis/credentials

## 📱 Features

- **Dashboard** - Trending content & AI insights
- **Research** - Search viral content across platforms
- **Viral Analysis** - Understand why content goes viral
- **Script Studio** - Generate viral scripts with AI
- **Thumbnail Studio** - Create click-worthy thumbnails
- **Clip Studio** - Auto-detect best video moments

## 🚀 Tech Stack

- **Frontend**: Next.js 14, TypeScript, TailwindCSS
- **AI Engine**: DeerFlow 2.0
- **Video Processing**: FFmpeg, Whisper
- **Deployment**: Vercel

## 📄 License

MIT
