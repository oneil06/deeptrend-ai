// Research endpoint - Real AI (DeerFlow + OpenAI)
import { NextRequest, NextResponse } from 'next/server'
import ai from '@/lib/ai-client'

export async function POST(request: NextRequest) {
  try {
    const body = await request.json()
    const { query, sources = ['youtube', 'twitter'], timeFilter = '7d' } = body

    // Call AI for real research
    const result = await ai.research(query)

    // Transform result to our format
    const formattedResults = formatResults(result, query)

    return NextResponse.json({
      success: true,
      results: formattedResults,
      query,
      sources,
      timeFilter,
    })
  } catch (error: any) {
    console.error('Research error:', error)
    return NextResponse.json({ 
      success: false, 
      error: error.message,
      results: [],
    }, { status: 500 })
  }
}

function formatResults(result: any, query: string) {
  const content = result?.content || result?.data || result || []
  
  // Handle array of results
  if (Array.isArray(content)) {
    return content.slice(0, 6).map((item: any, index: number) => ({
      id: `result-${Date.now()}-${index}`,
      title: item.title || query,
      platform: detectPlatform(item.url),
      views: formatNumber(item.views),
      likes: formatNumber(item.likes),
      age: item.date || 'recently',
      thumbnail: item.thumbnail || item.image || '',
      url: item.url || '',
      channel: item.channel || item.author || '',
    }))
  }
  
  return []
}

function detectPlatform(url: string): string {
  if (!url) return 'youtube'
  if (url.includes('youtube') || url.includes('youtu.be')) return 'youtube'
  if (url.includes('twitter') || url.includes('x.com')) return 'twitter'
  if (url.includes('tiktok')) return 'tiktok'
  if (url.includes('instagram')) return 'instagram'
  return 'youtube'
}

function formatNumber(num: number): string {
  if (!num) return '0'
  if (num >= 1000000) return `${(num / 1000000).toFixed(1)}M`
  if (num >= 1000) return `${(num / 1000).toFixed(1)}K`
  return num.toString()
}
