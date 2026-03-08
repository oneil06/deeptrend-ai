// Generate Thumbnails endpoint - Real AI integration
import { NextRequest, NextResponse } from 'next/server'
import deerflow from '@/lib/deerflow-client'

export async function POST(request: NextRequest) {
  try {
    const body = await request.json()
    const { prompt, style = 'youtube', variations = 3 } = body

    // Call DeerFlow for real thumbnail concepts
    const result = await deerflow.generateThumbnails(prompt, style)

    // Transform result to thumbnails
    const thumbnails = transformThumbnails(result, prompt, style)

    return NextResponse.json({
      success: true,
      thumbnails,
    })
  } catch (error: any) {
    console.error('Thumbnail generation error:', error)
    
    if (error.message.includes('ECONNREFUSED') || error.message.includes('fetch failed')) {
      return NextResponse.json({
        success: false,
        error: 'DeerFlow is not running. Please start DeerFlow with: cd deer-flow && make docker-start',
        thumbnails: [],
      }, { status: 503 })
    }
    
    return NextResponse.json({ 
      success: false, 
      error: error.message || 'Thumbnail generation failed',
      thumbnails: [],
    }, { status: 500 })
  }
}

function transformThumbnails(deerflowResult: any, prompt: string, style: string) {
  const content = deerflowResult?.content || deerflowResult?.data || deerflowResult

  if (!content) {
    return []
  }

  // Extract thumbnail concepts from DeerFlow response
  const concepts = content.thumbnails || content.concepts || content.images || []
  
  if (concepts.length === 0) {
    // Try to find array of concepts in response
    const arrayContent = Array.isArray(content) ? content : []
    return arrayContent.slice(0, 3).map((item: any, i: number) => ({
      id: `thumb-${Date.now()}-${i}`,
      concept: item.concept || item.title || `Concept ${i + 1}`,
      text: item.text || item.title || prompt.slice(0, 20),
      prompt,
      style,
      imageUrl: item.image_url || item.url || '',
    }))
  }

  return concepts.map((item: any, i: number) => ({
    id: item.id || `thumb-${Date.now()}-${i}`,
    concept: item.concept || item.title || `Concept ${i + 1}`,
    text: item.text || item.description || '',
    prompt,
    style,
    imageUrl: item.image_url || item.image || item.url || '',
  }))
}
