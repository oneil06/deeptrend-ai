'use client'

import { useState } from 'react'
import { Search, Youtube, Instagram, Twitter, MessageCircle, ExternalLink, Play, Clock, Filter } from 'lucide-react'

const platforms = [
  { id: 'all', label: 'All Platforms' },
  { id: 'youtube', label: 'YouTube' },
  { id: 'instagram', label: 'Instagram' },
  { id: 'twitter', label: 'X' },
  { id: 'reddit', label: 'Reddit' },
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

interface SearchResult {
  id: string
  title: string
  platform: string
  views: string
  likes: string
  age: string
  thumbnail: string
  url: string
  channel?: string
}

export default function ResearchPage() {
  const [selectedPlatform, setSelectedPlatform] = useState('all')
  const [timeFilter, setTimeFilter] = useState('7d')
  const [sortBy, setSortBy] = useState('views')
  const [searchQuery, setSearchQuery] = useState('')
  const [isSearching, setIsSearching] = useState(false)
  const [results, setResults] = useState<SearchResult[]>([])
  const [hasSearched, setHasSearched] = useState(false)

  const handleSearch = async () => {
    if (!searchQuery.trim()) return
    setIsSearching(true)
    setHasSearched(true)
    
    try {
      const res = await fetch('/api/research', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ 
          query: searchQuery,
          sources: selectedPlatform === 'all' ? ['youtube', 'twitter', 'reddit'] : [selectedPlatform],
          timeFilter
        })
      })
      const data = await res.json()
      if (data.results) {
        setResults(data.results)
      }
    } catch (err) {
      console.error('Search failed:', err)
    }
    
    setIsSearching(false)
  }

  const getPlatformIcon = (platform: string) => {
    switch (platform) {
      case 'youtube': return <Youtube className="w-4 h-4 text-red-500" />
      case 'twitter': return <Twitter className="w-4 h-4 text-blue-400" />
      case 'instagram': return <Instagram className="w-4 h-4 text-pink-500" />
      case 'reddit': return <MessageCircle className="w-4 h-4 text-orange-500" />
      default: return <Play className="w-4 h-4" />
    }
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
          <div className="flex gap-2">
            {platforms.map((platform) => (
              <button
                key={platform.id}
                onClick={() => setSelectedPlatform(platform.id)}
                className={`px-4 py-2 rounded-lg text-sm font-medium transition-colors ${
                  selectedPlatform === platform.id
                    ? 'bg-indigo-600 text-white'
                    : 'bg-slate-100 text-slate-600 hover:bg-slate-200'
                }`}
              >
                {platform.label}
              </button>
            ))}
          </div>

          <div className="flex-1" />

          <select
            value={timeFilter}
            onChange={(e) => setTimeFilter(e.target.value)}
            className="px-4 py-2 bg-slate-100 rounded-lg text-sm font-medium text-slate-600"
          >
            {timeFilters.map((filter) => (
              <option key={filter.id} value={filter.id}>{filter.label}</option>
            ))}
          </select>

          <select
            value={sortBy}
            onChange={(e) => setSortBy(e.target.value)}
            className="px-4 py-2 bg-slate-100 rounded-lg text-sm font-medium text-slate-600"
          >
            {sortOptions.map((option) => (
              <option key={option.id} value={option.id}>{option.label}</option>
            ))}
          </select>
        </div>
      </div>

      {/* Results */}
      {hasSearched ? (
        isSearching ? (
          <div className="grid grid-cols-3 gap-6">
            {[1,2,3,4,5,6].map(i => (
              <div key={i} className="bg-white rounded-2xl border border-slate-200 overflow-hidden">
                <div className="aspect-video bg-slate-200 animate-pulse" />
                <div className="p-4">
                  <div className="h-4 bg-slate-200 rounded w-3/4 animate-pulse" />
                </div>
              </div>
            ))}
          </div>
        ) : results.length > 0 ? (
          <div className="grid grid-cols-3 gap-6">
            {results.map((result) => (
              <div key={result.id} className="bg-white rounded-2xl border border-slate-200 overflow-hidden shadow-sm hover:shadow-md transition-all">
                <div className="relative aspect-video bg-slate-100">
                  {result.thumbnail ? (
                    <img src={result.thumbnail} alt={result.title} className="w-full h-full object-cover" />
                  ) : (
                    <div className="w-full h-full flex items-center justify-center">
                      <Play className="w-12 h-12 text-slate-300" />
                    </div>
                  )}
                  <div className="absolute top-3 left-3 w-8 h-8 bg-white rounded-lg flex items-center justify-center shadow">
                    {getPlatformIcon(result.platform)}
                  </div>
                </div>
                <div className="p-4">
                  {result.channel && (
                    <p className="text-xs text-indigo-600 font-medium mb-2">{result.channel}</p>
                  )}
                  <h3 className="font-semibold text-slate-900 line-clamp-2">{result.title}</h3>
                  <div className="flex items-center gap-3 mt-3 text-xs text-slate-500">
                    <span>{result.views} views</span>
                    <span>{result.likes}</span>
                    <span className="flex items-center gap-1 ml-auto">
                      <Clock className="w-3 h-3" /> {result.age}
                    </span>
                  </div>
                </div>
              </div>
            ))}
          </div>
        ) : (
          <div className="bg-white rounded-2xl border border-slate-200 p-12 text-center">
            <Search className="w-12 h-12 text-slate-300 mx-auto mb-4" />
            <h3 className="text-lg font-semibold text-slate-600 mb-2">No results found</h3>
            <p className="text-slate-500">Try different keywords or check your API keys</p>
          </div>
        )
      ) : (
        <div className="bg-white rounded-2xl border border-slate-200 p-12 text-center">
          <Search className="w-12 h-12 text-slate-300 mx-auto mb-4" />
          <h3 className="text-lg font-semibold text-slate-600 mb-2">Search for trending content</h3>
          <p className="text-slate-500">Enter a topic or keyword to find viral content</p>
        </div>
      )}
    </div>
  )
}
