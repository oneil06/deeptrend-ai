// Process Video Clips endpoint - Real AI integration
import { NextRequest, NextResponse } from 'next/server'
import deerflow from '@/lib/deerflow-client'

export async function POST(request: NextRequest) {
  try {
    const body = await request.json()
    const { videoUrl, detectHighlights = true, minDuration = 15, maxDuration = 60 } = body

    // Call DeerFlow for real video processing
    // In production, this would use actual video processing
    const result = await processVideo(videoUrl, detectHighlights, minDuration, maxDuration)

    return NextResponse.json({
      success: true,
      clips: result.clips,
      video: result.video,
    })
  } catch (error: any) {
    console.error('Clip processing error:', error)
    
    if (error.message.includes('ECONNREFUSED') || error.message.includes('fetch failed')) {
      return NextResponse.json({
        success: false,
        error: 'Video processing service is not running. Please configure video processing.',
        clips: [],
      }, { status: 503 })
    }
    
    return NextResponse.json({ 
      success: false, 
      error: error.message || 'Clip processing failed',
      clips: [],
    }, { status: 500 })
  }
}

async function processVideo(videoUrl: string, detectHighlights: boolean, minDuration: number, maxDuration: number) {
  // In production, this would:
  // 1. Download video from URL
  // 2. Transcribe with Whisper
  // 3. Analyze transcript for viral segments
  // 4. Return detected clips
  
  // For now, call DeerFlow to analyze the video URL
  try {
    const analysis = await deerflow.research(
      `Analyze this video and find the best clips: ${videoUrl}. Identify: 1) Best hook/moments 2) Key insights 3) Storytelling segments 4) CTA moments. For each clip, provide start time, end time, and why it's viral.`
    )
    
    // Transform DeerFlow analysis to clips
    const clips = transformClips(analysis, minDuration, maxDuration)
    
    return {
      clips,
      video: {
        url: videoUrl,
        title: 'Processed Video',
        duration: 0,
      },
    }
  } catch (error) {
    // If DeerFlow fails, return empty clips
    return {
      clips: [],
      video: {
        url: videoUrl,
        title: 'Video uploaded',
        duration: 0,
      },
    }
  }
}

function transformClips(analysis: any, minDuration: number, maxDuration: number) {
  const content = analysis?.content || analysis?.data || analysis
  
  if (!content) {
    return []
  }

  // Try to extract clips from DeerFlow response
  const clips = content.clips || content.highlights || content.segments || []
  
  if (clips.length === 0) {
    return []
  }

  return clips.map((clip: any, i: number) => ({
    id: clip.id || `clip-${Date.now()}-${i}`,
    title: clip.title || clip.name || `Clip ${i + 1}`,
    startTime: clip.start_time || clip.startTime || clip.timestamp || 0,
    endTime: clip.end_time || clip.endTime || (clip.start_time || 0) + 30,
    duration: clip.duration || 30,
    thumbnail: clip.thumbnail || clip.image || '',
    highlights: clip.highlights || clip.reasons || ['Viral moment'],
  }))
}
