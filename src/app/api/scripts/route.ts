// Generate Script endpoint - powered by DeerFlow
import { NextRequest, NextResponse } from 'next/server'

export async function POST(request: NextRequest) {
  try {
    const body = await request.json()
    const { topic, platform, audience, referenceVideo } = body

    // In production, call DeerFlow API
    // const deerflow = new DeerFlowClient()
    // const script = await deerflow.generateScript({ topic, platform, audience, referenceVideo })

    // Mock script response
    const hooks = [
      `I spent $50,000 on ${topic} so you don't have to — here's exactly what works.`,
      `What if you could automate 80% of your ${topic} work in under 10 minutes?`,
      `Most people don't know this about ${topic} — and it's costing them thousands.`,
    ]

    const titles = [
      `The Ultimate ${topic} Guide`,
      `I Tested ${topic} for 30 Days — Here's What Happened`,
      `Stop Wasting Time: ${topic} That Actually Works`,
    ]

    return NextResponse.json({
      success: true,
      script: {
        full: `${hooks[0]}\n\nIn this video about ${topic}, I'm going to show you the exact framework.\n\n${audience === 'beginner' ? "Let's start from the basics." : "If you already know the fundamentals, skip ahead."}\n\nStep 1: Understanding ${topic}\nStep 2: Key strategies\nStep 3: Implementation\n\nIf this helped, smash that subscribe button!`,
        hook: hooks,
        titles,
        platform,
        audience,
        topic,
      },
    })
  } catch (error) {
    return NextResponse.json({ success: false, error: 'Script generation failed' }, { status: 500 })
  }
}
