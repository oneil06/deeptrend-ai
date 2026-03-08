// Generate Script endpoint - Real AI (DeerFlow + OpenAI)
import { NextRequest, NextResponse } from 'next/server'
import ai from '@/lib/ai-client'

export async function POST(request: NextRequest) {
  try {
    const body = await request.json()
    const { topic, platform, audience, referenceVideo } = body

    // Call AI for real script generation
    const result = await ai.generateScript(topic, platform, audience)

    // Transform result
    const script = transformScript(result, topic, platform, audience)

    return NextResponse.json({
      success: true,
      script,
    })
  } catch (error: any) {
    console.error('Script error:', error)
    return NextResponse.json({ 
      success: false, 
      error: error.message,
      script: null,
    }, { status: 500 })
  }
}

function transformScript(result: any, topic: string, platform: string, audience: string) {
  const content = result?.content || result?.data || result

  if (!content) {
    return {
      full: `Enable AI to generate a script about ${topic}`,
      hook: [],
      titles: [],
      platform,
      audience,
      topic,
    }
  }

  const hook = content.hook || content.hooks || []
  const titles = content.titles || content.title_variations || []
  const fullScript = content.full || content.script || content.main || 

  return {
    full: typeof fullScript === 'string' ? fullScript : `Script for ${topic}`,
    hook: Array.isArray(hook) ? hook : [hook].filter(Boolean),
    titles: Array.isArray(titles) ? titles : [titles].filter(Boolean),
    platform,
    audience,
    topic,
  }
}
