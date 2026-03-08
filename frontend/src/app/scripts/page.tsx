'use client'

import { useState } from 'react'
import { FileText, Copy, Check, Sparkles, Download, RefreshCw, MessageSquare } from 'lucide-react'

const platforms = [
  { id: 'youtube', label: 'YouTube', selected: true },
  { id: 'tiktok', label: 'TikTok', selected: false },
  { id: 'instagram', label: 'Instagram', selected: false },
  { id: 'podcast', label: 'Podcast', selected: false },
]

const audiences = [
  'Beginners',
  'Intermediate',
  'Advanced',
  'Business Owners',
  'Creators',
  'Developers',
]

const mockScript = {
  hook: [
    "I spent $50,000 on AI tools so you don't have to — here's exactly what works.",
    "What if you could automate 80% of your work in under 10 minutes?",
    "Most people don't know this about AI tools — and it's costing them thousands.",
  ],
  intro: [
    "In this video, I'm going to show you the exact framework that helped me [result].",
    "By the end of this, you'll have a clear roadmap to [desired outcome].",
  ],
  main: [
    "Step 1: [Key concept] — This is where most people go wrong.",
    "Step 2: [Actionable tip] — Let me show you exactly how to do this.",
    "Step 3: [Common mistake] — Here's how to avoid it.",
  ],
  cta: [
    "If this helped, smash that subscribe button and drop a comment below!",
    "What did you think? Let me know in the comments!",
    "Next week, I'll be showing [next topic] — make sure you're subscribed!",
  ],
}

export default function ScriptsPage() {
  const [topic, setTopic] = useState('')
  const [referenceVideo, setReferenceVideo] = useState('')
  const [selectedPlatform, setSelectedPlatform] = useState('youtube')
  const [selectedAudience, setSelectedAudience] = useState('Intermediate')
  const [isGenerating, setIsGenerating] = useState(false)
  const [generatedScript, setGeneratedScript] = useState<any>(null)
  const [copiedSection, setCopiedSection] = useState('')

  const generateScript = () => {
    if (!topic.trim()) return
    setIsGenerating(true)
    
    // Simulate AI generation
    setTimeout(() => {
      setGeneratedScript({
        full: `${mockScript.hook[0]}\n\n${mockScript.intro[0]}\n\n${mockScript.main.join('\n\n')}\n\n${mockScript.cta[0]}`,
        hook: mockScript.hook,
        titles: [
          'The AI Tools That Changed Everything',
          'I Tested AI for 30 Days — Here\'s What Happened',
          'Stop Wasting Time: AI Workflows That Actually Work',
        ],
      })
      setIsGenerating(false)
    }, 3000)
  }

  const copyToClipboard = (text: string, section: string) => {
    navigator.clipboard.writeText(text)
    setCopiedSection(section)
    setTimeout(() => setCopiedSection(''), 2000)
  }

  return (
    <div className="space-y-6 animate-fade-in">
      {/* Header */}
      <div>
        <h1 className="text-3xl font-bold text-slate-900">Script Studio</h1>
        <p className="text-slate-500 mt-1">Generate viral scripts powered by DeerFlow AI</p>
      </div>

      <div className="grid grid-cols-3 gap-6">
        {/* Input Panel */}
        <div className="col-span-1 space-y-6">
          <div className="bg-white rounded-2xl border border-slate-200 p-6 space-y-4">
            <h2 className="font-semibold text-slate-900">Script Settings</h2>
            
            {/* Topic */}
            <div>
              <label className="block text-sm font-medium text-slate-700 mb-2">Topic</label>
              <textarea
                value={topic}
                onChange={(e) => setTopic(e.target.value)}
                placeholder="e.g., Building an AI agent from scratch"
                className="w-full px-4 py-3 bg-slate-50 border border-slate-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-indigo-500 resize-none"
                rows={3}
              />
            </div>

            {/* Reference Video */}
            <div>
              <label className="block text-sm font-medium text-slate-700 mb-2">Reference Video (optional)</label>
              <input
                type="text"
                value={referenceVideo}
                onChange={(e) => setReferenceVideo(e.target.value)}
                placeholder="YouTube URL"
                className="w-full px-4 py-3 bg-slate-50 border border-slate-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-indigo-500"
              />
            </div>

            {/* Platform */}
            <div>
              <label className="block text-sm font-medium text-slate-700 mb-2">Platform</label>
              <div className="flex flex-wrap gap-2">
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
            </div>

            {/* Audience */}
            <div>
              <label className="block text-sm font-medium text-slate-700 mb-2">Audience</label>
              <select
                value={selectedAudience}
                onChange={(e) => setSelectedAudience(e.target.value)}
                className="w-full px-4 py-3 bg-slate-50 border border-slate-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-indigo-500"
              >
                {audiences.map((audience) => (
                  <option key={audience} value={audience}>{audience}</option>
                ))}
              </select>
            </div>

            {/* Generate Button */}
            <button
              onClick={generateScript}
              disabled={isGenerating || !topic.trim()}
              className="w-full py-3 bg-gradient-to-r from-indigo-600 to-purple-600 text-white rounded-xl font-medium hover:from-indigo-700 hover:to-purple-700 transition-all disabled:opacity-50 flex items-center justify-center gap-2"
            >
              {isGenerating ? (
                <>
                  <RefreshCw className="w-5 h-5 animate-spin" />
                  Generating Script...
                </>
              ) : (
                <>
                  <Sparkles className="w-5 h-5" />
                  Generate Script
                </>
              )}
            </button>
          </div>

          {/* Tips */}
          <div className="bg-amber-50 rounded-2xl border border-amber-200 p-5">
            <h3 className="font-semibold text-amber-800 mb-2">💡 Tips for Better Scripts</h3>
            <ul className="text-sm text-amber-700 space-y-1">
              <li>• Be specific with your topic</li>
              <li>• Reference viral videos for style</li>
              <li>• Choose your target audience</li>
              <li>• Add a reference video for analysis</li>
            </ul>
          </div>
        </div>

        {/* Output Panel */}
        <div className="col-span-2 space-y-6">
          {generatedScript ? (
            <>
              {/* Title Suggestions */}
              <div className="bg-white rounded-2xl border border-slate-200 p-6">
                <div className="flex items-center justify-between mb-4">
                  <h2 className="font-semibold text-slate-900">Title Suggestions</h2>
                  <button className="text-sm text-indigo-600 hover:text-indigo-700 font-medium">
                    Regenerate →
                  </button>
                </div>
                <div className="space-y-2">
                  {generatedScript.titles.map((title: string, i: number) => (
                    <div 
                      key={i}
                      className="flex items-center justify-between p-3 bg-slate-50 rounded-lg hover:bg-slate-100 transition-colors cursor-pointer group"
                      onClick={() => copyToClipboard(title, `title-${i}`)}
                    >
                      <span className="text-slate-700">{title}</span>
                      {copiedSection === `title-${i}` ? (
                        <Check className="w-4 h-4 text-green-600" />
                      ) : (
                        <Copy className="w-4 h-4 text-slate-400 opacity-0 group-hover:opacity-100 transition-opacity" />
                      )}
                    </div>
                  ))}
                </div>
              </div>

              {/* Hook Variations */}
              <div className="bg-white rounded-2xl border border-slate-200 p-6">
                <h2 className="font-semibold text-slate-900 mb-4">Hook Variations</h2>
                <div className="space-y-2">
                  {generatedScript.hook.map((hook: string, i: number) => (
                    <div 
                      key={i}
                      className="flex items-center justify-between p-3 bg-gradient-to-r from-amber-50 to-orange-50 rounded-lg cursor-pointer group"
                      onClick={() => copyToClipboard(hook, `hook-${i}`)}
                    >
                      <span className="text-amber-900">{hook}</span>
                      {copiedSection === `hook-${i}` ? (
                        <Check className="w-4 h-4 text-green-600 flex-shrink-0" />
                      ) : (
                        <Copy className="w-4 h-4 text-amber-400 opacity-0 group-hover:opacity-100 transition-opacity flex-shrink-0" />
                      )}
                    </div>
                  ))}
                </div>
              </div>

              {/* Full Script */}
              <div className="bg-white rounded-2xl border border-slate-200 p-6">
                <div className="flex items-center justify-between mb-4">
                  <h2 className="font-semibold text-slate-900">Full Script</h2>
                  <div className="flex gap-2">
                    <button 
                      onClick={() => copyToClipboard(generatedScript.full, 'full')}
                      className="px-4 py-2 bg-slate-100 text-slate-700 rounded-lg text-sm font-medium hover:bg-slate-200 transition-colors flex items-center gap-2"
                    >
                      {copiedSection === 'full' ? <Check className="w-4 h-4" /> : <Copy className="w-4 h-4" />}
                      Copy
                    </button>
                    <button className="px-4 py-2 bg-indigo-600 text-white rounded-lg text-sm font-medium hover:bg-indigo-700 transition-colors flex items-center gap-2">
                      <Download className="w-4 h-4" />
                      Download
                    </button>
                  </div>
                </div>
                <div className="prose prose-slate max-w-none">
                  <pre className="whitespace-pre-wrap text-sm text-slate-700 font-sans bg-slate-50 p-4 rounded-xl">
                    {generatedScript.full}
                  </pre>
                </div>
              </div>
            </>
          ) : (
            <div className="bg-slate-100 rounded-2xl border-2 border-dashed border-slate-300 p-12 text-center">
              <FileText className="w-16 h-16 text-slate-300 mx-auto mb-4" />
              <h3 className="text-xl font-semibold text-slate-600 mb-2">No Script Generated Yet</h3>
              <p className="text-slate-500">Enter a topic and click generate to create your script</p>
            </div>
          )}
        </div>
      </div>
    </div>
  )
}
