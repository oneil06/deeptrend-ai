// DeepTrend AI - API Client
// Connects to DeerFlow for AI-powered research and analysis

const DEERFLOW_URL = process.env.NEEXT_PUBLIC_DEERFLOW_URL || 'http://localhost:2024'

export interface ResearchRequest {
  query: string
  sources?: string[]
  depth?: 'quick' | 'standard' | 'deep'
}

export interface AnalysisRequest {
  contentUrl: string
  contentType: 'video' | 'article' | 'post'
}

export interface ScriptRequest {
  topic: string
  platform: 'youtube' | 'tiktok' | 'instagram'
  audience: 'beginner' | 'intermediate' | 'advanced'
  referenceVideo?: string
}

export interface ThumbnailRequest {
  prompt: string
  style: 'youtube' | 'tiktok' | 'instagram'
  variations?: number
}

export interface ClipRequest {
  videoUrl: string
  detectHighlights?: boolean
  minDuration?: number
  maxDuration?: number
}

class DeerFlowClient {
  private baseUrl: string

  constructor(baseUrl: string = DEERFLOW_URL) {
    this.baseUrl = baseUrl
  }

  private async request<T>(endpoint: string, body: any): Promise<T> {
    const response = await fetch(`${this.baseUrl}${endpoint}`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify(body),
    })

    if (!response.ok) {
      throw new Error(`DeerFlow error: ${response.statusText}`)
    }

    return response.json()
  }

  // Research: Find trending content and insights
  async research(request: ResearchRequest) {
    return this.request('/api/research', {
      task: `Research ${request.query}`,
      sources: request.sources || ['youtube', 'twitter', 'reddit'],
      depth: request.depth || 'standard',
    })
  }

  // Analyze: Understand why content went viral
  async analyze(request: AnalysisRequest) {
    return this.request('/api/analyze', {
      url: request.contentUrl,
      type: request.contentType,
    })
  }

  // Script: Generate viral script
  async generateScript(request: ScriptRequest) {
    return this.request('/api/generate-script', {
      topic: request.topic,
      platform: request.platform,
      audience: request.audience,
      reference: request.referenceVideo,
    })
  }

  // Thumbnail: Generate thumbnail concepts
  async generateThumbnails(request: ThumbnailRequest) {
    return this.request('/api/generate-thumbnail', {
      prompt: request.prompt,
      style: request.style,
      variations: request.variations || 3,
    })
  }

  // Clip: Process video and find best segments
  async processClip(request: ClipRequest) {
    return this.request('/api/process-clip', {
      url: request.videoUrl,
      detect_highlights: request.detectHighlights ?? true,
      min_duration: request.minDuration || 15,
      max_duration: request.maxDuration || 60,
    })
  }
}

export const deerflow = new DeerFlowClient()
export default deerflow
