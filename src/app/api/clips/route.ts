// Process Video Clips endpoint - Real AI (DeerFlow + OpenAI)
import { NextRequest, NextResponse } from 'next/server'
import ai from '@/lib/ai-client'

export async function POST(request: NextRequest) {
  try {
    const body = await request.json()
    const { videoUrl, detectHighlights = true, minDuration = 15, maxDuration = 60 } = body

    // Call AI for real clip detection
    const result = await ai.processClips(videoUrl)

    // Transform result
    const clips = transformClips(result, minDuration, maxDuration)

    return NextResponse.json({
      success: true,
      clips,
      video: {
        url: videoUrl,
        title: 'Processed Video',
        duration: 0,
      },
    })
  } catch (error: any) {
    console.error('Clips error:', error)
    return NextResponse.json({ 
      success: false, 
      error: error.message,
      clips: [],
    }, { status: 500 })
  }
}

function transformClips(result: any, minDuration: number, maxDuration: number) {
  const content = result?.content || result?.data || result

  if (!content) {
    return []
  }

  const clipsArray = Array.isArray(content) ? content : [content]
  
  return clipsArray.slice(0, 6).map((clip: any, i: number) => ({
    id: clip.id || `clip-${Date.now()}-${i}`,
    title: clip.title || clip.name || `Clip ${i + 1}`,
    startTime: clip.start_time || clip.startTime || 0,
    endTime: clip.end_time || clip.endTime || 30,
    duration: clip.duration || 30,
    thumbnail: clip.thumbnail || clip.image || '',
    highlights: clip.highlights || clip.reasons || ['Viral moment'],
  }))
}
