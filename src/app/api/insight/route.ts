// Insight endpoint - Real AI-powered trend insights
import { NextRequest, NextResponse } from 'next/server'
import deerflow from '@/lib/deerflow-client'

export async function POST(request: NextRequest) {
  try {
    // Get AI-powered trend insights
    const result = await deerflow.research(
      'What are the current trending topics and content opportunities? What topics are gaining traction? Provide actionable insights for content creators.'
    )

    // Transform result to insight format
    const insight = transformInsight(result)

    return NextResponse.json({
      success: true,
      insight,
    })
  } catch (error: any) {
    console.error('Insight error:', error)
    
    if (error.message.includes('ECONNREFUSED') || error.message.includes('fetch failed')) {
      return NextResponse.json({
        success: false,
        error: 'DeerFlow is not running. Please start DeerFlow with: cd deer-flow && make docker-start',
        insight: null,
      }, { status: 503 })
    }
    
    return NextResponse.json({
      success: false,
      error: error.message || 'Failed to generate insight',
      insight: null,
    }, { status: 500 })
  }
}

function transformInsight(deerflowResult: any) {
  const content = deerflowResult?.content || deerflowResult?.data || deerflowResult

  if (!content) {
    return {
      title: 'Connect DeerFlow',
      content: 'Start DeerFlow to get AI-powered insights about trending topics and content opportunities.',
    }
  }

  // Extract insight from DeerFlow response
  return {
    title: content.title || content.topic || 'AI Insight',
    content: content.summary || content.insight || content.main || 'Analysis from DeerFlow AI',
  }
}
