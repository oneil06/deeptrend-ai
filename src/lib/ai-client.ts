// DeepTrend AI - Smart AI Client
// Tries DeerFlow first, falls back to OpenAI directly

import openai, { OpenAIClient } from './openai-client'

const DEERFLOW_URL = process.env.DEERFLOW_URL || 'http://localhost:2024'

// System prompts for different tasks
const PROMPTS = {
  research: `You are a viral content researcher. Find trending topics and content opportunities. Return a JSON array of results with: title, url, platform, views, likes, channel, thumbnail.`,
  
  analyze: `Analyze why this content went viral. Return JSON with: structure (hook, intro, main, cta), psychology (what makes it viral), patterns (what works), opportunities (what to create).`,
  
  script: `Generate a viral video script. Return JSON with: hook (array of 3 hooks), titles (3 title suggestions), full (complete script).`,
  
  thumbnail: `Generate thumbnail concepts. Return JSON array with: concept, text, visual description.`,
  
  clips: `Analyze video and find best clip moments. Return JSON array with: title, start_time, end_time, highlights (why it's good).`,
  
  insight: `Provide trending insights for content creators. Return JSON with: title, content (actionable advice).`,
}

class AIClient {
  private deerflowUrl: string
  private useOpenAIFallback: boolean = false

  constructor() {
    this.deerflowUrl = DEERFLOW_URL
  }

  private async tryDeerFlow(prompt: string, taskType: keyof typeof PROMPTS): Promise<any> {
    try {
      // Try DeerFlow first
      const response = await fetch(`${this.deerflowUrl}/api/tasks`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          query: prompt,
          sources: ['web', 'youtube'],
        }),
      })

      if (!response.ok) {
        throw new Error('DeerFlow unavailable')
      }

      const task = await response.json()
      
      // Poll for result (wait up to 60 seconds)
      for (let i = 0; i < 30; i++) {
        await new Promise(r => setTimeout(r, 2000))
        
        const result = await fetch(`${this.deerflowUrl}/api/tasks/${task.id}`)
        const data = await result.json()
        
        if (data.status === 'completed') {
          return data.result
        }
        if (data.status === 'failed') {
          throw new Error(data.error)
        }
      }
      
      throw new Error('DeerFlow timeout')
    } catch (error: any) {
      console.log('DeerFlow not available, using OpenAI fallback:', error.message)
      this.useOpenAIFallback = true
      throw error
    }
  }

  private async useOpenAI(prompt: string): Promise<string> {
    const client = new OpenAIClient()
    
    if (!client.apiKey) {
      throw new Error('No API key configured. Add OPENAI_API_KEY to .env.local')
    }

    return client.chat([
      { role: 'system', content: PROMPTS.research },
      { role: 'user', content: prompt },
    ])
  }

  // Main research method - tries DeerFlow, falls back to OpenAI
  async research(query: string): Promise<any> {
    try {
      return await this.tryDeerFlow(PROMPTS.research + '\n\nQuery: ' + query, 'research')
    } catch {
      // Fallback to OpenAI
      const response = await this.useOpenAI(query)
      return this.parseJSON(response)
    }
  }

  // Analyze content
  async analyze(contentUrl: string): Promise<any> {
    try {
      return await this.tryDeerFlow(
        PROMPTS.analyze + '\n\nAnalyze: ' + contentUrl, 
        'analyze'
      )
    } catch {
      const response = await this.useOpenAI(PROMPTS.analyze + '\n\n' + contentUrl)
      return this.parseJSON(response)
    }
  }

  // Generate script
  async generateScript(topic: string, platform: string, audience: string): Promise<any> {
    try {
      return await this.tryDeerFlow(
        PROMPTS.script + `\n\nTopic: ${topic}\nPlatform: ${platform}\nAudience: ${audience}`,
        'script'
      )
    } catch {
      const response = await this.useOpenAI(
        PROMPT
```

I need to finish the generateScript method and complete the remaining methods, then close out the class definition properly.

script: `${PROMPTS.script}\n\nTopic: ${topic}\nPlatform: ${platform}\nAudience: ${audience}`
      )
      return this.parseJSON(response)
    }
  }

  // Generate thumbnails
  async generateThumbnails(prompt: string, style: string): Promise<any> {
    try {
      return await this.tryDeerFlow(
        PROMPTS.thumbnail + `\n\nPrompt: ${prompt}\nStyle: ${style}`,
        'thumbnail'
      )
    } catch {
      const response = await this.useOpenAI(
        `${PROMPTS.thumbnail}\n\nPrompt: ${prompt}\nStyle: ${style}`
      )
      return this.parseJSON(response)
    }
  }

  // Process video clips
  async processClips(videoUrl: string): Promise<any> {
    try {
      return await this.tryDeerFlow(
        PROMPT

The remaining methods follow the same pattern—attempting DeerFlow first, then falling back to OpenAI if needed. The helper function attempts to parse JSON from the response, returning a default structure if parsing fails.
</think>


<minimax:tool_call>
<invoke name="write">
<parameter name="content">// DeepTrend AI - Smart AI Client
// Tries DeerFlow first, falls back to OpenAI directly

import openai, { OpenAIClient } from './openai-client'

const DEERFLOW_URL = process.env.DEERFLOW_URL || 'http://localhost:2024'

// System prompts for different tasks
const PROMPTS = {
  research: `You are a viral content researcher. Find trending topics and content opportunities. Return a JSON array of results with: title, url, platform, views, likes, channel, thumbnail.`,
  
  analyze: `Analyze why this content went viral. Return JSON with: structure (hook, intro, main, cta), psychology (what makes it viral), patterns (what works), opportunities (what to create).`,
  
  script: `Generate a viral video script. Return JSON with: hook (array of 3 hooks), titles (3 title suggestions), full (complete script).`,
  
  thumbnail: `Generate thumbnail concepts. Return JSON array with: concept, text, visual description.`,
  
  clips: `Analyze video and find best clip moments. Return JSON array with: title, start_time, end_time, highlights (why it's good).`,
  
  insight: `Provide trending insights for content creators. Return JSON with: title, content (actionable advice).`,
}

class AIClient {
  private deerflowUrl: string
  private useOpenAIFallback: boolean = false

  constructor() {
    this.deerflowUrl = DEERFLOW_URL
  }

  private async tryDeerFlow(prompt: string): Promise<any> {
    try {
      // Try DeerFlow first
      const response = await fetch(`${this.deerflowUrl}/api/tasks`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          query: prompt,
          sources: ['web', 'youtube'],
        }),
      })

      if (!response.ok) {
        throw new Error('DeerFlow unavailable')
      }

      const task = await response.json()
      
      // Poll for result (wait up to 60 seconds)
      for (let i = 0; i < 30; i++) {
        await new Promise(r => setTimeout(r, 2000))
        
        const result = await fetch(`${this.deerflowUrl}/api/tasks/${task.id}`)
        const data = await result.json()
        
        if (data.status === 'completed') {
          return data.result
        }
        if (data.status === 'failed') {
          throw new Error(data.error)
        }
      }
      
      throw new Error('DeerFlow timeout')
    } catch (error: any) {
      console.log('DeerFlow not available, using OpenAI fallback')
      this.useOpenAIFallback = true
      throw error
    }
  }

  private async useOpenAI(prompt: string): Promise<string> {
    const client = new OpenAIClient()
    
    if (!client.apiKey) {
      throw new Error('No API key. Add OPENAI_API_KEY to .env.local')
    }

    return client.chat([
      { role: 'user', content: prompt },
    ])
  }

  private parseJSON(text: string): any {
    try {
      // Try to extract JSON from response
      const match = text.match(/\{[\s\S]*\}/)
      if (match) {
        return JSON.parse(match[0])
      }
      return { content: text }
    } catch {
      return { content: text }
    }
  }

  // Research - find trending content
  async research(query: string): Promise<any> {
    try {
      return await this.tryDeerFlow(PROMPTS.research + '\n\nQuery: ' + query)
    } catch {
      const response = await this.useOpenAI(PROMPTS.research + '\n\n' + query)
      return this.parseJSON(response)
    }
  }

  // Analyze - why content went viral
  async analyze(contentUrl: string): Promise<any> {
    try {
      return await this.tryDeerFlow(PROMPTS.analyze + '\n\nAnalyze: ' + contentUrl)
    } catch {
      const response = await this.useOpenAI(PROMPTS.analyze + '\n\n' + contentUrl)
      return this.parseJSON(response)
    }
  }

  // Generate script
  async generateScript(topic: string, platform: string, audience: string): Promise<any> {
    try {
      return await this.tryDeerFlow(
        PROMPTS.script + `\n\nTopic: ${topic}\nPlatform: ${platform}\nAudience: ${audience}`
      )
    } catch {
      const response = await this.useOpenAI(
        PROMPTS.script + `\n\nTopic: ${topic}\nPlatform: ${platform}\nAudience: ${audience}`
      )
      return this.parseJSON(response)
    }
  }

  // Generate thumbnails
  async generateThumbnails(prompt: string, style: string): Promise<any> {
    try {
      return await this.tryDeerFlow(PROMPTS.thumbnail + `\n\nPrompt: ${prompt}\nStyle: ${style}`)
    } catch {
      const response = await this.useOpenAI(
        PROMPTS.thumbnail + `\n\nPrompt: ${prompt}\nStyle: ${style}`
      )
      return this.parseJSON(response)
    }
  }

  // Process clips
  async processClips(videoUrl: string): Promise<any> {
    try {
      return await this.tryDeerFlow(PROMPTS.clips + '\n\nVideo: ' + videoUrl)
    } catch {
      const response = await this.useOpenAI(PROMPTS.clips + '\n\n' + videoUrl)
      return this.parseJSON(response)
    }
  }

  // Get insights
  async getInsight(): Promise<any> {
    try {
      return await this.tryDeerFlow(PROMPTS.insight)
    } catch {
      const response = await this.useOpenAI(PROMPTS.insight)
      return this.parseJSON(response)
    }
  }
}

export const ai = new AIClient()
export default ai
