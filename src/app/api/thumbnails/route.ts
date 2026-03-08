// Generate Thumbnails endpoint - Real AI (DeerFlow + OpenAI)
import { NextRequest, NextResponse } from 'next/server'
import ai from '@/lib/ai-client'

export async function POST(request: NextRequest) {
  try {
    const body = await request.json()
    const { prompt, style = 'youtube', variations = 3 } = body

    // Call AI for real thumbnail concepts
    const result = await ai.generateThumbnails(prompt, style)

    // Transform result
    const thumbnails = transformThumbnails(result, prompt, style)

    return NextResponse.json({
      success: true,
      thumbnails,
    })
  } catch (error: any) {
    console.error('Thumbnail error:', error)
    return NextResponse.json({ 
      success: false, 
      error: error.message,
      thumbnails: [],
    }, { status: 500 })
  }
}

function transformThumbnails(result: any, prompt: string, style: string) {
  const content = result?.content || result?.data || result

  if (!content) {
    return []
  }

  // Handle array of concepts
  const concepts = Array.isArray(content) ? content : [content]
  
  return concepts.slice(0, 3).map((item: any, i: number) => ({
    id: `thumb-${Date.now()}-${i}`,
    concept: item.concept || item.title || `Concept ${i + 1}`,
    text: item.text || item.description || prompt.slice(0, 20),
    prompt,
    style,
    imageUrl: item.image_url || item.image || item.url || '',
  }))
}
