# DeepTrend AI - Getting Started

## Prerequisites

- Node.js 18+
- npm or pnpm

## Setup

```bash
# 1. Navigate to the project
cd deeptrend-ai

# 2. Install dependencies
npm install

# 3. Copy environment file
cp .env.local.example .env.local

# 4. Add your API keys to .env.local
# - OPENAI_API_KEY=sk-...
# - DEERFLOW_URL=http://localhost:2024

# 5. Start development server
npm run dev
```

## Project Structure

```
deeptrend-ai/
├── src/
│   ├── app/
│   │   ├── page.tsx          # Dashboard
│   │   ├── research/         # Research page
│   │   ├── analysis/         # Viral analysis
│   │   ├── scripts/         # Script studio
│   │   ├── thumbnails/       # Thumbnail studio
│   │   ├── clips/           # Clip studio
│   │   ├── reports/         # Reports page
│   │   └── settings/        # Settings page
│   └── components/
│       └── Sidebar.tsx      # Navigation
├── package.json
└── README.md
```

## Adding DeerFlow

See: https://github.com/bytedance/deer-flow

```bash
git clone https://github.com/bytedance/deer-flow.git
cd deer-flow
make docker-init
make docker-start
```

## Deployment (Vercel)

```bash
# Push to GitHub
git init
git add .
git commit -m "DeepTrend AI MVP"
git remote add origin https://github.com/YOUR_USERNAME/deeptrend-ai.git
git push -u origin main

# Deploy on Vercel
# 1. Go to vercel.com
# 2. Import your repo
# 3. Add environment variables
# 4. Deploy
```
