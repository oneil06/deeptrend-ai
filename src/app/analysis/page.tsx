'use client'

import { useState } from 'react'
import { Brain, Zap, Target, Lightbulb, Copy, Check, ExternalLink, Play, Search } from 'lucide-react'

export default function AnalysisPage() {
  const [contentUrl, setContentUrl] = useState('')
  const [isAnalyzing, setIsAnalyzing] = useState(false)
  const [analysis, setAnalysis] = useState<any>(null)
  const [activeTab, setActiveTab] = useState('structure')
  const [copiedText, setCopiedText] = useState('')

  const analyzeContent = async () => {
    if (!contentUrl.trim()) return
    setIsAnalyzing(true)
    
    try {
      const res = await fetch('/api/analyze', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ contentUrl, contentType: 'video' })
      })
      const data = await res.json()
      if (data.analysis) {
        setAnalysis(data.analysis)
      }
    } catch (err) {
      console.error('Analysis failed:', err)
    }
    
    setIsAnalyzing(false)
  }

  const copyToClipboard = (text: string) => {
    navigator.clipboard.writeText(text)
    setCopiedText(text)
    setTimeout(() => setCopiedText(''), 2000)
  }

  return (
    <div className="space-y-6 animate-fade-in">
      {/* Header */}
      <div>
        <h1 className="text-3xl font-bold text-slate-900">Viral Analysis</h1>
        <p className="text-slate-500 mt-1">Understand why content goes viral</p>
      </div>

      {/* URL Input */}
      <div className="bg-white rounded-2xl border border-slate-200 p-6">
        <div className="flex gap-4">
          <div className="flex-1 relative">
            <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-slate-400" />
            <input
              type="text"
              value={contentUrl}
              onChange={(e) => setContentUrl(e.target.value)}
              placeholder="Paste a YouTube or video URL to analyze..."
              className="w-full pl-12 pr-4 py-3 bg-slate-50 border border-slate-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-indigo-500"
            />
          </div>
          <button
            onClick={analyzeContent}
            disabled={isAnalyzing || !contentUrl.trim()}
            className="px-6 py-3 bg-indigo-600 text-white rounded-xl font-medium hover:bg-indigo-700 transition-colors disabled:opacity-50 flex items-center gap-2"
          >
            {isAnalyzing ? (
              <>
                <Brain className="w-5 h-5 animate-pulse" />
                Analyzing...
              </>
            ) : (
              <>
                <Brain className="w-5 h-5" />
                Analyze
              </>
            )}
          </button>
        </div>
      </div>

      {/* Results */}
      {analysis ? (
        <div className="bg-white rounded-2xl border border-slate-200 overflow-hidden">
          {/* Tabs */}
          <div className="border-b border-slate-200">
            <div className="flex gap-1 p-2">
              {['structure', 'psychology', 'patterns', 'opportunities'].map((tab) => (
                <button
                  key={tab}
                  onClick={() => setActiveTab(tab)}
                  className={`px-4 py-2 rounded-lg text-sm font-medium transition-colors ${
                    activeTab === tab
                      ? 'bg-indigo-600 text-white'
                      : 'text-slate-600 hover:bg-slate-100'
                  }`}
                >
                  {tab.charAt(0).toUpperCase() + tab.slice(1)}
                </button>
              ))}
            </div>
          </div>

          {/* Content */}
          <div className="p-6">
            {activeTab === 'structure' && (
              <div className="space-y-6">
                {/* Hook */}
                <div className="bg-gradient-to-r from-amber-50 to-orange-50 rounded-xl p-5 border border-amber-200">
                  <div className="flex items-start justify-between">
                    <div>
                      <div className="flex items-center gap-2 mb-2">
                        <Zap className="w-5 h-5 text-amber-600" />
                        <span className="text-sm font-bold text-amber-800">Hook</span>
                        <span className="ml-auto bg-amber-600 text-white text-xs px-2 py-0.5 rounded-full">
                          {analysis.structure?.hook?.effectiveness}%
                        </span>
                      </div>
                      <p className="text-lg font-semibold text-slate-900">"{analysis.structure?.hook?.text}"</p>
                      <p className="mt-2 text-sm text-slate-600">{analysis.structure?.hook?.analysis}</p>
                    </div>
                  </div>
                </div>

                {/* Intro */}
                <div className="bg-gradient-to-r from-blue-50 to-indigo-50 rounded-xl p-5 border border-blue-200">
                  <div className="flex items-start justify-between">
                    <div>
                      <div className="flex items-center gap-2 mb-2">
                        <Brain className="w-5 h-5 text-blue-600" />
                        <span className="text-sm font-bold text-blue-800">Intro</span>
                        <span className="ml-auto bg-blue-600 text-white text-xs px-2 py-0.5 rounded-full">
                          {analysis.structure?.intro?.effectiveness}%
                        </span>
                      </div>
                      <p className="text-lg font-semibold text-slate-900">"{analysis.structure?.intro?.text}"</p>
                      <p className="mt-2 text-sm text-slate-600">{analysis.structure?.intro?.analysis}</p>
                    </div>
                  </div>
                </div>

                {/* Main */}
                <div className="bg-gradient-to-r from-green-50 to-emerald-50 rounded-xl p-5 border border-green-200">
                  <div className="flex items-start justify-between">
                    <div>
                      <div className="flex items-center gap-2 mb-2">
                        <Target className="w-5 h-5 text-green-600" />
                        <span className="text-sm font-bold text-green-800">Main Content</span>
                        <span className="ml-auto bg-green-600 text-white text-xs px-2 py-0.5 rounded-full">
                          {analysis.structure?.main?.effectiveness}%
                        </span>
                      </div>
                      <p className="text-lg font-semibold text-slate-900">"{analysis.structure?.main?.text}"</p>
                      <p className="mt-2 text-sm text-slate-600">{analysis.structure?.main?.analysis}</p>
                    </div>
                  </div>
                </div>

                {/* CTA */}
                <div className="bg-gradient-to-r from-slate-50 to-slate-100 rounded-xl p-5 border border-slate-200">
                  <div className="flex items-start justify-between">
                    <div>
                      <div className="flex items-center gap-2 mb-2">
                        <ExternalLink className="w-5 h-5 text-slate-600" />
                        <span className="text-sm font-bold text-slate-700">Call to Action</span>
                        <span className="ml-auto bg-slate-400 text-white text-xs px-2 py-0.5 rounded-full">
                          {analysis.structure?.cta?.effectiveness}%
                        </span>
                      </div>
                      <p className="text-lg font-semibold text-slate-900">"{analysis.structure?.cta?.text}"</p>
                      <p className="mt-2 text-sm text-slate-600">{analysis.structure?.cta?.analysis}</p>
                    </div>
                  </div>
                </div>
              </div>
            )}

            {activeTab === 'psychology' && (
              <div className="grid grid-cols-2 gap-4">
                {analysis.psychology?.map((item: any, i: number) => (
                  <div key={i} className="bg-gradient-to-br from-purple-50 to-pink-50 rounded-xl p-5 border border-purple-200">
                    <div className="flex items-center justify-between mb-3">
                      <span className="font-bold text-slate-900">{item.type}</span>
                      <span className="text-sm font-medium text-purple-600">{item.score}%</span>
                    </div>
                    <div className="w-full bg-purple-200 rounded-full h-2 mb-2">
                      <div className="bg-purple-600 h-2 rounded-full" style={{ width: `${item.score}%` }} />
                    </div>
                    <p className="text-sm text-slate-600">{item.description || item.analysis}</p>
                  </div>
                ))}
              </div>
            )}

            {activeTab === 'patterns' && (
              <div className="space-y-4">
                {analysis.patterns?.map((pattern: any, i: number) => (
                  <div key={i} className="bg-slate-50 rounded-xl p-4 border border-slate-200 flex items-center justify-between">
                    <div>
                      <h3 className="font-semibold text-slate-900">{pattern.name}</h3>
                      <p className="text-sm text-slate-500">Engagement: {pattern.engagement}</p>
                    </div>
                  </div>
                ))}
              </div>
            )}

            {activeTab === 'opportunities' && (
              <div className="space-y-4">
                {analysis.opportunities?.map((opp: any, i: number) => (
                  <div key={i} className="bg-gradient-to-r from-indigo-50 to-purple-50 rounded-xl p-5 border border-indigo-200">
                    <div className="flex items-start justify-between mb-3">
                      <h3 className="font-bold text-slate-900">{opp.title}</h3>
                      <span className={`px-3 py-1 rounded-full text-xs font-medium ${
                        opp.potential === 'High' ? 'bg-green-100 text-green-700' : 'bg-amber-100 text-amber-700'
                      }`}>
                        {opp.potential} Potential
                      </span>
                    </div>
                    {opp.gap && <p className="text-sm text-slate-600 mb-3">{opp.gap}</p>}
                    {opp.recommendation && (
                      <div className="bg-white rounded-lg p-3 border border-indigo-100">
                        <div className="flex items-center gap-2 mb-1">
                          <Lightbulb className="w-4 h-4 text-amber-500" />
                          <span className="text-sm font-medium text-slate-700">Recommendation</span>
                        </div>
                        <p className="text-sm text-slate-600">{opp.recommendation}</p>
                      </div>
                    )}
                  </div>
                ))}
              </div>
            )}
          </div>
        </div>
      ) : (
        <div className="bg-white rounded-2xl border border-slate-200 p-12 text-center">
          <Brain className="w-16 h-16 text-slate-300 mx-auto mb-4" />
          <h3 className="text-xl font-semibold text-slate-600 mb-2">Analyze Viral Content</h3>
          <p className="text-slate-500">Paste a URL above to understand why it went viral</p>
        </div>
      )}
    </div>
  )
}
