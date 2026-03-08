// DeepTrend AI - TypeScript Types

export interface User {
  id: string
  email: string
  name: string
  avatar?: string
  subscription: SubscriptionPlan
  createdAt: Date
}

export type SubscriptionPlan = 'free' | 'pro' | 'creator' | 'agency'

export interface TrendingContent {
  id: string
  title: string
  platform: Platform
  thumbnail: string
  views: number
  likes: number
  comments: number
  age: Date
  url: string
  channel?: string
}

export type Platform = 'youtube' | 'tiktok' | 'instagram' | 'twitter' | 'reddit'

export interface ContentAnalysis {
  id: string
  contentId: string
  structure: ContentStructure
  psychology: Psychology[]
  patterns: ContentPattern[]
  opportunities: ContentOpportunity[]
  createdAt: Date
}

export interface ContentStructure {
  hook: { text: string; effectiveness: number; analysis: string }
  intro: { text: string; effectiveness: number; analysis: string }
  main: { text: string; effectiveness: number; analysis: string }
  cta: { text: string; effectiveness: number; analysis: string }
}

export interface Psychology {
  type: string
  description: string
  score: number
}

export interface ContentPattern {
  name: string
  frequency: 'low' | 'medium' | 'high' | 'very high'
  engagement: string
}

export interface ContentOpportunity {
  title: string
  potential: 'low' | 'medium' | 'high'
  gap: string
  recommendation: string
}

export interface Script {
  id: string
  userId: string
  topic: string
  platform: Platform
  audience: string
  fullScript: string
  hook: string[]
  titles: string[]
  createdAt: Date
}

export interface Thumbnail {
  id: string
  userId: string
  prompt: string
  style: 'youtube' | 'tiktok' | 'instagram'
  imageUrl: string
  concept: string
  createdAt: Date
}

export interface Video {
  id: string
  userId: string
  sourceUrl: string
  title: string
  duration: number
  thumbnail: string
  uploadedAt: Date
}

export interface Clip {
  id: string
  videoId: string
  title: string
  startTime: number
  endTime: number
  duration: number
  thumbnail: string
  highlights: string[]
  exportUrl?: string
  createdAt: Date
}

export interface Report {
  id: string
  userId: string
  title: string
  type: 'trend' | 'competitor' | 'research' | 'analysis'
  insights: number
  content: any
  createdAt: Date
}

export interface ResearchQuery {
  id: string
  userId: string
  query: string
  platforms: Platform[]
  timeFilter: '24h' | '7d' | '30d'
  sortBy: 'views' | 'growth' | 'engagement'
  results: TrendingContent[]
  createdAt: Date
}
