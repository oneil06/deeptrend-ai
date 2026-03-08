'use client'

import { useState } from 'react'
import { Image, Sparkles, Download, RefreshCw, Palette, Type, Wand2 } from 'lucide-react'

const styles = [
  { id: 'youtube', label: 'YouTube Thumbnail' },
  { id: 'tiktok', label: 'TikTok Cover' },
  { id: 'instagram', label: 'Instagram Post' },
]

const mockThumbnails = [
  {
    id: 1,
    concept: 'Robot vs Designer',
    text: 'AI Took My Job',
    prompt: 'Create a YouTube thumbnail showing a robot on one side and a surprised designer on the other. Bold text "AI Took My Job" in red. Dramatic lighting, high contrast, clickbait style.',
    image: 'https://picsum.photos/seed/thumb1/320/180',
  },
  {
    id: 2,
    concept: 'Shocked Creator Face',
    text: 'This AI Tool Changed Everything',
    prompt: 'YouTube thumbnail with a shocked creator face looking at their screen. Text "This AI Tool Changed Everything" in bold yellow letters. Vibrant colors, dynamic composition.',
    image: 'https://picsum.photos/seed/thumb2/320/180',
  },
  {
    id: 3,
    concept: 'Before/After',
    text: '$0 to $10K',
    prompt: 'Split screen before/after thumbnail. Left side shows messy desk, right side shows organized workspace with laptop. Text "$0 to $10K" in green. Motivational style.',
    image: 'https://picsum.photos/seed/thumb3/320/180',
  },
]

export default function ThumbnailsPage() {
  const [prompt, setPrompt] = useState('')
  const [selectedStyle, setSelectedStyle] = useState('youtube')
  const [isGenerating, setIsGenerating] = useState(false)
  const [generated, setGenerated] = useState(mockThumbnails)

  const generateThumbnails = () => {
    if (!prompt.trim()) return
    setIsGenerating(true)
    
    setTimeout(() => {
      const newThumbnails = [
        {
          id: Date.now(),
          concept: 'New Concept',
          text: prompt.slice(0, 30) + '...',
          prompt: prompt,
          image: `https://picsum.photos/seed/${Date.now()}/320/180`,
        },
        ...mockThumbnails,
      ]
      setGenerated(newThumbnails)
      setIsGenerating(false)
    }, 4000)
  }

  return (
    <div className="space-y-6 animate-fade-in">
      {/* Header */}
      <div>
        <h1 className="text-3xl font-bold text-slate-900">Thumbnail Studio</h1>
        <p className="text-slate-500 mt-1">Generate viral thumbnails with AI</p>
      </div>

      <div className="grid grid-cols-3 gap-6">
        {/* Input Panel */}
        <div className="col-span-1 space-y-6">
          <div className="bg-white rounded-2xl border border-slate-200 p-6 space-y-4">
            <h2 className="font-semibold text-slate-900">Thumbnail Settings</h2>

            {/* Prompt */}
            <div>
              <label className="block text-sm font-medium text-slate-700 mb-2">
                Describe your thumbnail
              </label>
              <textarea
                value={prompt}
                onChange={(e) => setPrompt(e.target.value)}
                placeholder="e.g., A surprised creator looking at their screen showing amazing AI results"
                className="w-full px-4 py-3 bg-slate-50 border border-slate-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-indigo-500 resize-none"
                rows={4}
              />
            </div>

            {/* Style */}
            <div>
              <label className="block text-sm font-medium text-slate-700 mb-2">Style</label>
              <div className="flex gap-2">
                {styles.map((style) => (
                  <button
                    key={style.id}
                    onClick={() => setSelectedStyle(style.id)}
                    className={`flex-1 px-4 py-2 rounded-lg text-sm font-medium transition-colors ${
                      selectedStyle === style.id
                        ? 'bg-indigo-600 text-white'
                        : 'bg-slate-100 text-slate-600 hover:bg-slate-200'
                    }`}
                  >
                    {style.label}
                  </button>
                ))}
              </div>
            </}

            {/* Quick Options */}
            <div>
              <label className="block text-sm font-medium text-slate-700 mb-2">Quick Options</label>
              <div className="flex flex-wrap gap-2">
                {['Bold Text', 'Emotion', 'High Contrast', 'Split Screen', 'Before/After'].map((opt) => (
                  <button
                    key={opt}
                    className="px-3 py-1.5 bg-slate-100 text-slate-600 rounded-lg text-xs font-medium hover:bg-slate-200 transition-colors"
                  >
                    + {opt}
                  </button>
                ))}
              </div>
            </div>

            {/* Generate */}
            <button
              onClick={generateThumbnails}
              disabled={isGenerating || !prompt.trim()}
              className="w-full py-3 bg-gradient-to-r from-indigo-600 to-purple-600 text-white rounded-xl font-medium hover:from-indigo-700 hover:to-purple-700 transition-all disabled:opacity-50 flex items-center justify-center gap-2"
            >
              {isGenerating ? (
                <>
                  <RefreshCw className="w-5 h-5 animate-spin" />
                  Generating...
                </>
              ) : (
                <>
                  <Wand2 className="w-5 h-5" />
                  Generate Thumbnails
                </>
              )}
            </button>
          </div>

          {/* Tips */}
          <div className="bg-purple-50 rounded-2xl border border-purple-200 p-5">
            <h3 className="font-semibold text-purple-800 mb-2">🎨 Thumbnail Tips</h3>
            <ul className="text-sm text-purple-700 space-y-1">
              <li>• Use bold, readable text</li>
              <li>• Include facial expressions</li>
              <li>• High contrast colors work best</li>
              <li>• Create curiosity gap</li>
            </ul>
          </div>
        </div>

        {/* Output Panel */}
        <div className="col-span-2">
          <div className="flex items-center justify-between mb-4">
            <h2 className="font-semibold text-slate-900">Generated Thumbnails</h2>
            <span className="text-sm text-slate-500">{generated.length} results</span>
          </div>

          <div className="grid grid-cols-2 gap-4">
            {generated.map((thumb, i) => (
              <div 
                key={thumb.id}
                className={`bg-white rounded-2xl border border-slate-200 overflow-hidden shadow-sm hover:shadow-md transition-all stagger-${i + 1} animate-slide-up`}
                style={{ animationFillMode: 'both' }}
              >
                {/* Image */}
                <div className="relative aspect-video bg-slate-100 group">
                  <img 
                    src={thumb.image} 
                    alt={thumb.concept}
                    className="w-full h-full object-cover"
                  />
                  {/* Overlay */}
                  <div className="absolute inset-0 bg-black/60 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center gap-2">
                    <button className="p-2 bg-white rounded-lg hover:bg-slate-100">
                      <Download className="w-5 h-5 text-slate-700" />
                    </button>
                    <button className="p-2 bg-white rounded-lg hover:bg-slate-100">
                      <RefreshCw className="w-5 h-5 text-slate-700" />
                    </button>
                  </div>
                </div>

                {/* Info */}
                <div className="p-4">
                  <h3 className="font-semibold text-slate-900">{thumb.concept}</h3>
                  <p className="text-sm text-slate-500 mt-1">"{thumb.text}"</p>
                </div>
              </div>
            ))}
          </div>

          {/* Prompt Display */}
          {prompt && (
            <div className="mt-6 bg-slate-50 rounded-xl p-4 border border-slate-200">
              <div className="flex items-center gap-2 mb-2">
                <Sparkles className="w-4 h-4 text-indigo-600" />
                <span className="text-sm font-medium text-slate-700">Prompt Used</span>
              </div>
              <p className="text-sm text-slate-600">{prompt}</p>
            </div>
          )}
        </div>
      </div>
    </div>
  )
}
