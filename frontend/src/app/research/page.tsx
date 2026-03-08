'use client'

import { useState } from 'react'
import { Search, Filter, Youtube, Instagram, Twitter, MessageCircle, ExternalLink, Play, Clock, TrendingUp } from 'lucide-react'

const platforms = [
  { id: 'all', label: 'All Platforms', icon: null },
  { id: 'youtube', label: 'YouTube', icon: Youtube },
  { id: 'tiktok', label: 'TikTok', icon: null },
  { id: 'instagram', label: 'Instagram', icon: Instagram },
  { id: 'twitter', label: 'X', icon: Twitter },
  { id: 'reddit', label: 'Reddit', icon: MessageCircle },
]

const timeFilters = [
  { id: '24h', label: 'Last 24 hours' },
  { id: '7d', label: 'Last 7 days' },
  { id: '30d', label: 'Last 30 days' },
]

const sortOptions = [
  { id: 'views', label: 'Most Views' },
  { id: 'growth', label: 'Fastest Growth' },
  { id: 'engagement', label: 'Most Engagement' },
]

const mockResults = [
  {
    id: 1,
    title: 'Building an AI Agent from Scratch - Full Tutorial',
    platform: 'youtube',
    views: '3.2M',
    likes: '124K',
    comments: '8.9K',
    age: '2 days ago',
    thumbnail: 'https://picsum.photos/seed/aiagent/320/180',
    channel: 'AI Builders',
  },
  {
    id: 2,
    title: 'I Let AI Run My Business for 30 Days',
    platform: 'youtube',
    views: '2.8M',
    likes: '98K',
    comments: '6.2K',
    age: '5 days ago',
    thumbnail: 'https://picsum.photos/seed/aibus/320/180',
    channel: 'Tech Experiments',
  },
  {
    id: 3,
    title: 'The End of Programming as We Know It',
    platform: 'youtube',
    views: '1.9M',
    likes: '76K',
    comments: '4.1K',
    age: '3 days ago',
    thumbnail: 'https://picsum.photos/seed/prog/320/180',
    channel: 'Code Stories',
  },
  {
    id: 4,
    title: 'Midjourney V7 vs DALL-E 4 - Ultimate Test',
    platform: 'youtube',
    views: '1.4M',
    likes: '62K',
    comments: '3.8K',
    age: '1 day ago',
    thumbnail: 'https://picsum.photos/seed/mjv7/320/180',
    channel: 'AI Art Lab',
  },
  {
    id: 5,
    title: 'How to Make $10K/Month with AI Side Hustles',
    platform: 'youtube',
    views: '987K',
    likes: '45K',
    comments: '2.1K',
    age: '4 days ago',
    thumbnail: 'https://picsum.photos/seed/sideh/320/180',
    channel: 'Money with AI',
  },
  {
    id: 6,
    title: 'Claude 4 vs GPT-5 - Which One Wins?',
    platform: 'youtube',
    views: '756K',
    likes: '38K',
    comments: '2.8K',
    age: '6 hours ago',
    thumbnail: 'https://picsum.photos/seed/claude/320/180',
    channel: 'AI Battle',
  },
]

export default function ResearchPage() {
  const [selectedPlatform, setSelectedPlatform] = useState('all')
  const [timeFilter, setTimeFilter] = useState('7d')
  const [sortBy, setSortBy] = useState('views')
  const [searchQuery, setSearchQuery] = useState('')
  const [isSearching, setIsSearching] = useState(false)

  const handleSearch = () => {
    if (!searchQuery.trim()) return
    setIsSearching(true)
    // Simulate search - in production, this would call DeerFlow
    setTimeout(() => setIsSearching(false), 2000)
  }

  return (
    <div className="space-y-6 animate-fade-in">
      {/* Header */}
      <div>
        <h1 className="text-3xl font-bold text-slate-900">Research</h1>
        <p className="text-slate-500 mt-1">Discover viral content trends</p>
      </div>

      {/* Search Bar */}
      <div className="bg-white rounded-2xl border border-slate-200 p-6">
        <div className="flex gap-4">
          <div className="flex-1 relative">
            <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-slate-400" />
            <input
              type="text"
              placeholder="Search for topics, niches, or keywords..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              onKeyDown={(e) => e.key === 'Enter' && handleSearch()}
              className="w-full pl-12 pr-4 py-3 bg-slate-50 border border-slate-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-indigo-500"
            />
          </div>
          <button 
            onClick={handleSearch}
            disabled={isSearching}
            className="px-6 py-3 bg-indigo-600 text-white rounded-xl font-medium hover:bg-indigo-700 transition-colors disabled:opacity-50"
          >
            {isSearching ? 'Searching...' : 'Research'}
          </button>
        </div>

        {/* Filters */}
        <div className="flex flex-wrap gap-4 mt-6">
          {/* Platform filters */}
          <div className="flex gap-2">
            {platforms.map((platform) => {
              const Icon = platform.icon
              return (
                <button
                  key={platform.id}
                  onClick={() => setSelectedPlatform(platform.id)}
                  className={`flex items-center gap-2 px-4 py-2 rounded-lg text-sm font-medium transition-colors ${
                    selectedPlatform === platform.id
                      ? 'bg-indigo-600 text-white'
                      : 'bg-slate-100 text-slate-600 hover:bg-slate-200'
                  }`}
                >
                  {Icon && <Icon className="w-4 h-4" />}
                  {platform.label}
                </button>
              )
            })}
          </div>

          <div className="flex-1" />

          {/* Time filter */}
          <select
            value={timeFilter}
            onChange={(e) => setTimeFilter(e.target.value)}
            className="px-4 py-2 bg-slate-100 rounded-lg text-sm font-medium text-slate-600 border-0 focus:ring-2 focus:ring-indigo-500"
          >
            {timeFilters.map((filter) => (
              <option key={filter.id} value={filter.id}>{filter.label}</option>
            ))}
          </select>

          {/* Sort */}
          <select
            value={sortBy}
            onChange={(e) => setSortBy(e.target.value)}
            className="px-4 py-2 bg-slate-100 rounded-lg text-sm font-medium text-slate-600 border-0 focus:ring-2 focus:ring-indigo-500"
          >
            {sortOptions.map((option) => (
              <option key={option.id} value={option.id}>{option.label}</option>
            ))}
          </select>
        </div>
      </div>

      {/* Results */}
      <div className="grid grid-cols-3 gap-6">
        {mockResults.map((result, i) => (
          <div 
            key={result.id}
            className={`bg-white rounded-2xl border border-slate-200 overflow-hidden shadow-sm hover:shadow-md transition-all duration-300 hover:-translate-y-1 stagger-${i + 1} animate-slide-up`}
            style={{ animationFillMode: 'both' }}
          >
            <div className="relative aspect-video bg-slate-100">
              <img 
                src={result.thumbnail} 
                alt={result.title}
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
            </div>
            <div className="p-4">
              <p className="text-xs text-indigo-600 font-medium mb-2">{result.channel}</p>
              <h3 className="font-semibold text-slate-900 line-clamp-2 leading-tight">
                {result.title}
              </h3>
              <div className="flex items-center gap-3 mt-3 text-xs text-slate-500">
                <span className="flex items-center gap-1">
                  <Play className="w-3 h-3" /> {result.views}
                </span>
                <span>{result.likes}</span>
                <span>{result.comments}</span>
                <span className="flex items-center gap-1 ml-auto">
                  <Clock className="w-3 h-3" /> {result.age}
                </span>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  )
}
