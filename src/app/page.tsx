'use client'

import { useState } from 'react'
import { Search, TrendingUp, Play, ExternalLink, Youtube, Instagram, Twitter, MessageCircle, ArrowUpRight, Clock } from 'lucide-react'

// Mock trending data
const trendingContent = [
  {
    id: 1,
    title: 'I Tried AI Tools for 30 Days - Here\'s What Happened',
    platform: 'youtube',
    views: '2.4M',
    likes: '89K',
    age: '2 days ago',
    thumbnail: 'https://picsum.photos/seed/ai1/320/180',
  },
  {
    id: 2,
    title: 'This AI Tool Replaced My Entire Design Team',
    platform: 'youtube',
    views: '1.8M',
    likes: '67K',
    age: '3 days ago',
    thumbnail: 'https://picsum.photos/seed/ai2/320/180',
  },
  {
    id: 3,
    title: 'Building a $1M SaaS in 90 Days with AI',
    platform: 'youtube',
    views: '956K',
    likes: '42K',
    age: '1 day ago',
    thumbnail: 'https://picsum.photos/seed/saas/320/180',
  },
  {
    id: 4,
    title: 'ChatGPT-5: The Future is Here',
    platform: 'twitter',
    views: '450K',
    likes: '23K',
    age: '5 hours ago',
    thumbnail: 'https://picsum.photos/seed/chat/320/180',
  },
  {
    id: 5,
    title: 'Midjourney V7 - Mind Blowing Results',
    platform: 'instagram',
    views: '320K',
    likes: '28K',
    age: '1 day ago',
    thumbnail: 'https://picsum.photos/seed/mj/320/180',
  },
  {
    id: 6,
    title: 'I Built an AI Agent That Makes $10K/month',
    platform: 'youtube',
    views: '1.2M',
    likes: '51K',
    age: '4 days ago',
    thumbnail: 'https://picsum.photos/seed/agent/320/180',
  },
]

const platformIcons = {
  youtube: Youtube,
  twitter: Twitter,
  instagram: Instagram,
  reddit: MessageCircle,
}

export default function Dashboard() {
  const [searchQuery, setSearchQuery] = useState('')

  return (
    <div className="space-y-8 animate-fade-in">
      {/* Header */}
      <div>
        <h1 className="text-3xl font-bold text-slate-900">Dashboard</h1>
        <p className="text-slate-500 mt-1">Your creator intelligence hub</p>
      </div>

      {/* Search */}
      <div className="relative">
        <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-slate-400" />
        <input
          type="text"
          placeholder="Find viral content... (e.g., 'AI tools for designers')"
          value={searchQuery}
          onChange={(e) => setSearchQuery(e.target.value)}
          className="w-full pl-12 pr-4 py-4 bg-white border border-slate-200 rounded-2xl shadow-sm focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:border-transparent text-lg"
        />
        <div className="absolute right-4 top-1/2 -translate-y-1/2">
          <kbd className="px-3 py-1 bg-slate-100 text-slate-500 text-sm rounded-lg font-mono">⌘K</kbd>
        </div>
      </div>

      {/* Quick Stats */}
      <div className="grid grid-cols-4 gap-4">
        {[
          { label: 'Trending Today', value: '127', change: '+12%', icon: TrendingUp },
          { label: 'Scripts Generated', value: '34', change: '+8', icon: MessageCircle },
          { label: 'Clips Created', value: '89', change: '+23', icon: Play },
          { label: 'Thumbnails Made', value: '156', change: '+31', icon: ArrowUpRight },
        ].map((stat, i) => {
          const Icon = stat.icon
          return (
            <div 
              key={stat.label}
              className={`bg-white p-6 rounded-2xl border border-slate-200 shadow-sm stagger-${i + 1} animate-slide-up`}
              style={{ animationFillMode: 'both' }}
            >
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm text-slate-500">{stat.label}</p>
                  <p className="text-2xl font-bold mt-1">{stat.value}</p>
                </div>
                <div className="w-12 h-12 bg-indigo-50 rounded-xl flex items-center justify-center">
                  <Icon className="w-6 h-6 text-indigo-600" />
                </div>
              </div>
              <p className="text-sm text-green-600 mt-3 font-medium">{stat.change} this week</p>
            </div>
          )
        })}
      </div>

      {/* Trending Content */}
      <div>
        <div className="flex items-center justify-between mb-6">
          <h2 className="text-xl font-bold text-slate-900">Trending Content</h2>
          <div className="flex gap-2">
            {['All', 'YouTube', 'TikTok', 'Instagram', 'X'].map((filter) => (
              <button
                key={filter}
                className={`px-4 py-2 rounded-lg text-sm font-medium transition-colors ${
                  filter === 'All' 
                    ? 'bg-indigo-600 text-white' 
                    : 'bg-white text-slate-600 hover:bg-slate-50 border border-slate-200'
                }`}
              >
                {filter}
              </button>
            ))}
          </div>
        </div>

        <div className="grid grid-cols-3 gap-6">
          {trendingContent.map((content, i) => {
            const PlatformIcon = platformIcons[content.platform as keyof typeof platformIcons]
            return (
              <div 
                key={content.id}
                className={`bg-white rounded-2xl border border-slate-200 overflow-hidden shadow-sm hover:shadow-md transition-all duration-300 hover:-translate-y-1 stagger-${i + 1} animate-slide-up`}
                style={{ animationFillMode: 'both' }}
              >
                {/* Thumbnail */}
                <div className="relative aspect-video bg-slate-100">
                  <img 
                    src={content.thumbnail} 
                    alt={content.title}
                    className="w-full h-full object-cover"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent opacity-0 hover:opacity-100 transition-opacity flex items-end">
                    <div className="p-4 w-full flex gap-2">
                      <button className="flex-1 bg-white/90 hover:bg-white text-slate-900 py-2 rounded-lg text-sm font-medium flex items-center justify-center gap-2">
                        <Play className="w-4 h-4" /> Analyze
                      </button>
                      <button className="p-2 bg-white/90 hover:bg-white rounded-lg">
                        <ExternalLink className="w-4 h-4 text-slate-700" />
                      </button>
                    </div>
                  </div>
                  {/* Platform badge */}
                  <div className="absolute top-3 left-3 w-8 h-8 bg-white rounded-lg flex items-center justify-center shadow">
                    <PlatformIcon className="w-4 h-4 text-slate-700" />
                  </div>
                </div>

                {/* Content */}
                <div className="p-4">
                  <h3 className="font-semibold text-slate-900 line-clamp-2 leading-tight">
                    {content.title}
                  </h3>
                  <div className="flex items-center gap-4 mt-3 text-sm text-slate-500">
                    <span className="flex items-center gap-1">
                      <Play className="w-3 h-3" /> {content.views}
                    </span>
                    <span>{content.likes} likes</span>
                    <span className="flex items-center gap-1">
                      <Clock className="w-3 h-3" /> {content.age}
                    </span>
                  </div>
                </div>
              </div>
            )
          })}
        </div>
      </div>

      {/* AI Insights */}
      <div className="bg-gradient-to-r from-indigo-600 to-purple-600 rounded-2xl p-6 text-white">
        <div className="flex items-start justify-between">
          <div>
            <h3 className="text-lg font-bold">AI Insight</h3>
            <p className="mt-2 text-indigo-100">
              Content about <strong>AI workflow tutorials</strong> is trending 340% above average. 
              Consider creating a video about AI tools for designers - there's a clear content gap.
            </p>
            <button className="mt-4 bg-white text-indigo-600 px-4 py-2 rounded-lg font-medium text-sm">
              Generate Script →
            </button>
          </div>
          <div className="w-12 h-12 bg-white/20 rounded-xl flex items-center justify-center">
            <Sparkles className="w-6 h-6" />
          </div>
        </div>
      </div>
    </div>
  )
}
