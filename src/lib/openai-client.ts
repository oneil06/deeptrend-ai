// DeepTrend AI - Direct OpenAI Client (when DeerFlow isn't available)
// This provides a fallback using OpenAI directly

const OPENAI_API_KEY = process.env.OPENAI_API_KEY

export interface OpenAIMessage {
  role: 'system' | 'user' | 'assistant'
  content: string
}

class OpenAIClient {
  private apiKey: string
  private baseUrl: string

  constructor(apiKey?: string) {
    this.apiKey = apiKey || OPENAI_API_KEY || ''
    this.baseUrl = 'https://api.openai.com/v1'
  }

  async chat(messages: OpenAIMessage[], model: string = 'gpt-4') {
    const response = await fetch(`${this.baseUrl}/chat/completions`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        'Authorization': `Bearer ${this.apiKey}`,
      },
      body: JSON.stringify({
        model,
        messages,
        temperature: 0.7,
      }),
    })

    if (!response.ok) {
      throw new Error(`OpenAI error: ${response.statusText}`)
    }

    const data = await response.json()
    return data.choices[0]?.message?.content || ''
  }
}

export const openai = new OpenAIClient()
export default openai
