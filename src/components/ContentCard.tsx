'use client'

import Image from 'next/image'
import { Play, Clock, ExternalLink } from 'lucide-react'
import { formatNumber, formatTimeAgo, getPlatformColor } from '@/lib/utils'
import { Platform, TrendingContent } from '@/types'

interface ContentCardProps {
  content: TrendingContent
  onAnalyze?: () => void
  onViewOriginal?: () => void
}

const platformIcons: Record<Platform, string> = {
  youtube: '/icons/youtube.svg',
  tiktok: '/icons/tiktok.svg',
  instagram: '/icons/instagram.svg',
  twitter: '/icons/twitter.svg',
  reddit: '/icons/reddit.svg',
}

export function ContentCard({ content, onAnalyze, onViewOriginal }: ContentCardProps) {
  return (
    <div className="group bg-white rounded-2xl border border-slate-200 overflow-hidden shadow-sm hover:shadow-md transition-all duration-300 hover:-translate-y-1">
      {/* Thumbnail */}
      <div className="relative aspect-video bg-slate-100">
        <img 
          src={content.thumbnail}
          alt={content.title}
          className="w-full h-full object-cover"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent opacity-0 group-hover:opacity-100 transition-opacity flex items-end">
          <div className="p-4 w-full flex gap-2">
            {onAnalyze && (
              <button 
                onClick={onAnalyze}
                className="flex-1 bg-white/90 hover:bg-white text-slate-900 py-2 rounded-lg text-sm font-medium flex items-center justify-center gap-2"
              >
                <Play className="w-4 h-4" /> Analyze
              </button>
            )}
            {onViewOriginal && (
              <button 
                onClick={onViewOriginal}
                className="p-2 bg-white/90 hover:bg-white rounded-lg"
              >
                <ExternalLink className="w-4 h-4 text-slate-700" />
              </button>
            )}
          </div>
        </div>
        
        {/* Platform badge */}
        <div 
          className="absolute top-3 left-3 w-8 h-8 bg-white rounded-lg flex items-center justify-center shadow"
          style={{ backgroundColor: getPlatformColor(content.platform) }}
        >
          <PlatformIcon platform={content.platform} />
        </div>
      </div>

      {/* Content info */}
      <div className="p-4">
        {content.channel && (
          <p className="text-xs text-indigo-600 font-medium mb-2">{content.channel}</p>
        )}
        <h3 className="font-semibold text-slate-900 line-clamp-2 leading-tight mb-3">
          {content.title}
        </h3>
        <div className="flex items-center gap-3 text-sm text-slate-500">
          <span className="flex items-center gap-1">
            <Play className="w-3 h-3" /> {formatNumber(content.views)}
          </span>
          <span>{formatNumber(content.likes)}</span>
          <span className="flex items-center gap-1 ml-auto">
            <Clock className="w-3 h-3" /> {formatTimeAgo(content.age)}
          </span>
        </div>
      </div>
    </div>
  )
}

function PlatformIcon({ platform }: { platform: Platform }) {
  const colors = {
    youtube: 'text-red-500',
    tiktok: 'text-black',
    instagram: 'text-pink-500',
    twitter: 'text-blue-400',
    reddit: 'text-orange-500',
  }
  
  return (
    <span className={`text-xs font-bold ${colors[platform]}`}>
      {platform.slice(0, 2).toUpperCase()}
    </span>
  )
}
