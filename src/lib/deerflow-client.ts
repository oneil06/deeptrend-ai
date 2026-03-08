// DeerFlow API Client - Real integration
const DEERFLOW_URL = process.env.DEERFLOW_URL || 'http://localhost:2024'

export interface DeerFlowRequest {
  query: string
  sources?: string[]
}

export interface DeerFlowResponse {
  id: string
  status: 'pending' | 'running' | 'completed' | 'failed'
  result?: any
  error?: string
}

class DeerFlowClient {
  private baseUrl: string

  constructor(baseUrl: string = DEERFLOW_URL) {
    this.baseUrl = baseUrl
  }

  // Create a research task
  async createTask(request: DeerFlowRequest): Promise<DeerFlowResponse> {
    const response = await fetch(`${this.baseUrl}/api/tasks`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({
        query: request.query,
        sources: request.sources || ['web', 'youtube', 'twitter'],
      }),
    })

    if (!response.ok) {
      throw new Error(`DeerFlow error: ${response.statusText}`)
    }

    return response.json()
  }

  // Get task status/result
  async getTask(taskId: string): Promise<DeerFlowResponse> {
    const response = await fetch(`${this.baseUrl}/api/tasks/${taskId}`, {
      method: 'GET',
    })

    if (!response.ok) {
      throw new Error(`DeerFlow error: ${response.statusText}`)
    }

    return response.json()
  }

  // Wait for task completion
  async waitForResult(taskId: string, maxAttempts: number = 30): Promise<DeerFlowResponse> {
    for (let i = 0; i < maxAttempts; i++) {
      const result = await this.getTask(taskId)
      
      if (result.status === 'completed') {
        return result
      }
      
      if (result.status === 'failed') {
        throw new Error(result.error || 'Task failed')
      }
      
      // Wait 2 seconds before next poll
      await new Promise(resolve => setTimeout(resolve, 2000))
    }
    
    throw new Error('Task timed out')
  }

  // Research: Find trending content and insights
  async research(query: string, sources?: string[]): Promise<any> {
    try {
      // Create task
      const task = await this.createTask({ query, sources })
      
      // Wait for result
      const result = await this.waitForResult(task.id)
      
      return result.result
    } catch (error) {
      console.error('DeerFlow research error:', error)
      throw error
    }
  }

  // Analyze: Understand why content went viral
  async analyze(contentUrl: string): Promise<any> {
    return this.research(`Analyze why this content went viral: ${contentUrl}`)
  }

  // Script: Generate viral script
  async generateScript(topic: string, platform: string, audience: string): Promise<any> {
    return this.research(
      `Generate a viral ${platform} script about ${topic} for ${audience} audience. Include hook, intro, main content, and CTA.`
    )
  }

  // Thumbnail: Generate thumbnail concepts
  async generateThumbnails(prompt: string, style: string): Promise<any> {
    return this.research(
      `Generate thumbnail concepts for: ${prompt}. Style: ${style}. Provide 3 distinct concepts with text and visual descriptions.`
    )
  }
}

export const deerflow = new DeerFlowClient()
export default deerflow
