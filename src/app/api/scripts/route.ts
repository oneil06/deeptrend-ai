// Generate Script endpoint - Real DeerFlow integration
import { NextRequest, NextResponse } from 'next/server'
import deerflow from '@/lib/deerflow-client'

export async function POST(request: NextRequest) {
  try {
    const body = await request.json()
    const { topic, platform, audience, referenceVideo } = body

    // Call DeerFlow for real script generation
    const result = await deerflow.generateScript(topic, platform, audience)

    // Transform result
    const script = transformScript(result, topic, platform, audience)

    return NextResponse.json({
      success: true,
      script,
    })
  } catch (error: any) {
    console.error('Script generation error:', error)
    
    if (error.message.includes('ECONNREFUSED') || error.message.includes('fetch failed')) {
      return NextResponse.json({
        success: false,
        error: 'DeerFlow is not running. Please start DeerFlow with: cd deer-flow && make docker-start',
        script: null,
      }, { status: 503 })
    }
    
    return NextResponse.json({ 
      success: false, 
      error: error.message || 'Script generation failed',
      script: null,
    }, { status: 500 })
  }
}

function transformScript(deerflowResult: any, topic: string, platform: string, audience: string) {
  const content = deerflowResult?.content || deerflowResult?.data || deerflowResult

  // Try to extract script parts from DeerFlow's response
  const hook = content?.hook || content?.hooks || [
    `I spent months researching ${topic} so you don't have to — here's exactly what works.`,
    `What if you could master ${topic} in under 10 minutes?`,
    `Most people get ${topic} completely wrong — here's the truth.`,
  ]

  const titles = content?.titles || content?.title_variations || [
    `The Complete ${topic} Guide`,
    `I Tried ${topic} for 30 Days — Here's What Happened`,
    `Everything About ${topic} You Need to Know`,
  ]

  const fullScript = content?.full_script || content?.script || content?.main || 
    `${hook[0]}\n\nIn this video about ${topic}, I'm going to show you everything you need to know.\n\n${audience === 'beginner' ? "Let's start from the basics." : "If you already know the fundamentals, skip ahead."}\n\nStep 1: Understanding ${topic}\nStep 2: Key strategies\nStep 3: Implementation\n\nIf this helped, subscribe and drop a comment below!`

  return {
    full: fullScript,
    hook: Array.isArray(hook) ? hook : [hook],
    titles: Array.isArray(titles) ? titles : [titles],
    platform,
    audience,
    topic,
  }
}
