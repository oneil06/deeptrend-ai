'use client'

import { useState, useEffect } from 'react'
import { Search, TrendingUp, Play, ExternalLink, Youtube, Instagram, Twitter, MessageCircle, ArrowUpRight, Clock, Sparkles, RefreshCw } from 'lucide-react'

interface TrendingItem {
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

export default function Dashboard() {
  const [searchQuery, setSearchQuery] = useState('')
  const [trending, setTrending] = useState<TrendingItem[]>([])
  const [loading, setLoading] = useState(true)
  const [insight, setInsight] = useState<{title: string, content: string} | null>(null)

  useEffect(() => {
    fetchTrending()
    fetchInsight()
  }, [])

  const fetchTrending = async () => {
    setLoading(true)
    try {
      const res = await fetch('/api/research', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ query: searchQuery || 'trending viral content', sources: ['youtube', 'twitter', 'reddit'] })
      })
      const data = await res.json()
      if (data.results) {
        setTrending(data.results)
      }
    } catch (err) {
      console.error('Failed to fetch trending:', err)
    }
    setLoading(false)
  }

  const fetchInsight = async () => {
    try {
      const res = await fetch('/api/insight', { method: 'POST' })
      const data = await res.json()
      if (data.insight) {
        setInsight(data.insight)
      }
    } catch (err) {
      console.error('Failed to fetch insight:', err)
    }
  }

  const handleSearch = (e: React.FormEvent) => {
    e.preventDefault()
    fetchTrending()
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
    <div className="space-y-8 animate-fade-in">
      {/* Header */}
      <div>
        <h1 className="text-3xl font-bold text-slate-900">Dashboard</h1>
        <p className="text-slate-500 mt-1">Your creator intelligence hub</p>
      </div>

      {/* Search */}
      <form onSubmit={handleSearch}>
        <div className="relative">
          <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-slate-400" />
          <input
            type="text"
            placeholder="Find viral content... (e.g., 'AI tools for designers')"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="w-full pl-12 pr-4 py-4 bg-white border border-slate-200 rounded-2xl shadow-sm focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:border-transparent text-lg"
          />
          <button type="submit" className="absolute right-4 top-1/2 -translate-y-1/2">
            <kbd className="px-3 py-1 bg-slate-100 text-slate-500 text-sm rounded-lg font-mono">↵</kbd>
          </button>
        </div>
      </form>

      {/* Quick Stats */}
      <div className="grid grid-cols-4 gap-4">
        <div className="bg-white p-6 rounded-2xl border border-slate-200 shadow-sm">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm text-slate-500">Trending Now</p>
              <p className="text-2xl font-bold mt-1">{trending.length || 0}</p>
            </div>
            <div className="w-12 h-12 bg-indigo-50 rounded-xl flex items-center justify-center">
              <TrendingUp className="w-6 h-6 text-indigo-600" />
            </div>
          </div>
        </div>
        <div className="bg-white p-6 rounded-2xl border border-slate-200 shadow-sm">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm text-slate-500">Scripts</p>
              <p className="text-2xl font-bold mt-1">-</p>
            </div>
            <div className="w-12 h-12 bg-purple-50 rounded-xl flex items-center justify-center">
              <Play className="w-6 h-6 text-purple-600" />
            </div>
          </div>
        </div>
        <div className="bg-white p-6 rounded-2xl border border-slate-200 shadow-sm">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm text-slate-500">Clips</p>
              <p className="text-2xl font-bold mt-1">-</p>
            </div>
            <div className="w-12 h-12 bg-green-50 rounded-xl flex items-center justify-center">
              <Clock className="w-6 h-6 text-green-600" />
            </div>
          </div>
        </div>
        <div className="bg-white p-6 rounded-2xl border border-slate-200 shadow-sm">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm text-slate-500">Thumbnails</p>
              <p className="text-2xl font-bold mt-1">-</p>
            </div>
            <div className="w-12 h-12 bg-pink-50 rounded-xl flex items-center justify-center">
              <ArrowUpRight className="w-6 h-6 text-pink-600" />
            </div>
          </div>
        </div>
      </div>

      {/* Trending Content */}
      <div>
        <div className="flex items-center justify-between mb-6">
          <h2 className="text-xl font-bold text-slate-900">Trending Content</h2>
          <button onClick={fetchTrending} className="p-2 hover:bg-slate-100 rounded-lg">
            <RefreshCw className={`w-5 h-5 text-slate-500 ${loading ? 'animate-spin' : ''}`} />
          </button>
        </div>

        {loading ? (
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
        ) : trending.length > 0 ? (
          <div className="grid grid-cols-3 gap-6">
            {trending.map((item) => (
              <div key={item.id} className="bg-white rounded-2xl border border-slate-200 overflow-hidden shadow-sm hover:shadow-md transition-all">
                <div className="relative aspect-video bg-slate-100">
                  {item.thumbnail ? (
                    <img src={item.thumbnail} alt={item.title} className="w-full h-full object-cover" />
                  ) : (
                    <div className="w-full h-full flex items-center justify-center">
                      <Play className="w-12 h-12 text-slate-300" />
                    </div>
                  )}
                  <div className="absolute top-3 left-3 w-8 h-8 bg-white rounded-lg flex items-center justify-center shadow">
                    {getPlatformIcon(item.platform)}
                  </div>
                </div>
                <div className="p-4">
                  <h3 className="font-semibold text-slate-900 line-clamp-2">{item.title}</h3>
                  <div className="flex items-center gap-3 mt-3 text-sm text-slate-500">
                    <span>{item.views}</span>
                    <span>{item.likes}</span>
                    <span>{item.age}</span>
                  </div>
                </div>
              </div>
            ))}
          </div>
        ) : (
          <div className="bg-white rounded-2xl border border-slate-200 p-12 text-center">
            <TrendingUp className="w-12 h-12 text-slate-300 mx-auto mb-4" />
            <h3 className="text-lg font-semibold text-slate-600 mb-2">No trending content found</h3>
            <p className="text-slate-500">Try a different search or check your API connection</p>
          </div>
        )}
      </div>

      {/* AI Insight */}
      {insight && (
        <div className="bg-gradient-to-r from-indigo-600 to-purple-600 rounded-2xl p-6 text-white">
          <div className="flex items-start justify-between">
            <div>
              <h3 className="text-lg font-bold flex items-center gap-2">
                <Sparkles className="w-5 h-5" /> AI Insight
              </h3>
              <p className="mt-2 text-indigo-100">{insight.content}</p>
            </div>
          </div>
        </div>
      )}
    </div>
  )
}
