// Insight endpoint - Real AI (DeerFlow + OpenAI)
import { NextRequest, NextResponse } from 'next/server'
import ai from '@/lib/ai-client'

export async function POST(request: NextRequest) {
  try {
    // Get AI-powered trend insights
    const result = await ai.getInsight()

    // Transform result
    const insight = transformInsight(result)

    return NextResponse.json({
      success: true,
      insight,
    })
  } catch (error: any) {
    console.error('Insight error:', error)
    return NextResponse.json({
      success: false,
      error: error.message,
      insight: null,
    }, { status: 500 })
  }
}

function transformInsight(result: any) {
  const content = result?.content || result?.data || result

  if (!content) {
    return {
      title: 'AI Insight',
      content: 'Enable AI to get insights',
    }
  }

  return {
    title: content.title || content.topic || 'AI Insight',
    content: content.summary || content.insight || content.content || 'Analysis complete',
  }
}
