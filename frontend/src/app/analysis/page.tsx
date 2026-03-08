'use client'

import { useState } from 'react'
import { Brain, Zap, Target, Lightbulb, Copy, Check, ExternalLink, Play } from 'lucide-react'

const mockAnalysis = {
  content: {
    title: 'Building an AI Agent from Scratch - Full Tutorial',
    platform: 'youtube',
    views: '3.2M',
    thumbnail: 'https://picsum.photos/seed/aiagent/640/360',
  },
  structure: {
    hook: {
      text: "I spent $50,000 on AI tools so you don't have to. Here's exactly what works.",
      effectiveness: '94%',
      analysis: 'Uses social proof + curiosity gap. Immediately establishes authority while promising specific value.',
    },
    intro: {
      text: 'In this video, I\'m going to show you the exact 5-step framework that helped me automate 80% of my workflow.',
      effectiveness: '87%',
      analysis: 'Sets clear expectation with numbers. "5-step framework" and "80%" create tangible value proposition.',
    },
    main: {
      text: 'Step 1: Identify your highest-leverage task... [demonstrates each tool]',
      effectiveness: '91%',
      analysis: 'Structured approach with real demonstration. Viewers can follow along step by step.',
    },
    cta: {
      text: 'If this helped, smash that subscribe button and drop a comment below!',
      effectiveness: '72%',
      analysis: 'Standard CTA. Could be more specific to increase engagement.',
    },
  },
  psychology: [
    { type: 'Curiosity Gap', description: 'Viewers want to know what $50K revealed', score: 95 },
    { type: 'FOMO', description: 'Fear of missing out on AI productivity wave', score: 88 },
    { type: 'Efficiency', description: 'Promise of 80% workflow automation', score: 92 },
    { type: 'Social Proof', description: 'Spending $50K establishes authority', score: 85 },
  ],
  patterns: [
    { name: 'Quick Tips Format', frequency: 'High', engagement: '+45%' },
    { name: 'Before/After', frequency: 'Medium', engagement: '+67%' },
    { name: 'Storytelling', frequency: 'High', engagement: '+52%' },
    { name: 'Tutorial Walkthrough', frequency: 'Very High', engagement: '+78%' },
  ],
  opportunities: [
    {
      title: 'AI Workflow Tutorials for Designers',
      potential: 'High',
      gap: 'Only 12% of AI content targets designers specifically',
      recommendation: 'Create tutorials focusing on design-specific AI tools (Figma AI, Midjourney for UI, etc.)',
    },
    {
      title: 'No-Code AI Automation',
      potential: 'Medium',
      gap: 'Growing search volume for "no-code AI"',
      recommendation: 'Target beginners who want AI without programming',
    },
  ],
}

export default function AnalysisPage() {
  const [activeTab, setActiveTab] = useState('structure')
  const [copiedText, setCopiedText] = useState('')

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

      {/* Featured Analysis */}
      <div className="bg-white rounded-2xl border border-slate-200 overflow-hidden">
        <div className="relative h-48 bg-slate-900">
          <img 
            src={mockAnalysis.content.thumbnail} 
            alt={mockAnalysis.content.title}
            className="w-full h-full object-cover opacity-60"
          />
          <div className="absolute inset-0 flex items-center justify-center">
            <button className="w-16 h-16 bg-white/20 hover:bg-white/30 backdrop-blur rounded-full flex items-center justify-center transition-colors">
              <Play className="w-8 h-8 text-white ml-1" />
            </button>
          </div>
          <div className="absolute bottom-4 left-4 right-4">
            <h2 className="text-white font-bold text-xl">{mockAnalysis.content.title}</h2>
            <p className="text-white/80 text-sm">{mockAnalysis.content.views} views</p>
          </div>
        </div>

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
                        {mockAnalysis.structure.hook.effectiveness}
                      </span>
                    </div>
                    <p className="text-lg font-semibold text-slate-900">"{mockAnalysis.structure.hook.text}"</p>
                    <p className="mt-2 text-sm text-slate-600">{mockAnalysis.structure.hook.analysis}</p>
                  </div>
                  <button 
                    onClick={() => copyToClipboard(mockAnalysis.structure.hook.text)}
                    className="p-2 hover:bg-slate-100 rounded-lg transition-colors"
                  >
                    {copiedText === mockAnalysis.structure.hook.text ? (
                      <Check className="w-4 h-4 text-green-600" />
                    ) : (
                      <Copy className="w-4 h-4 text-slate-400" />
                    )}
                  </button>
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
                        {mockAnalysis.structure.intro.effectiveness}
                      </span>
                    </div>
                    <p className="text-lg font-semibold text-slate-900">"{mockAnalysis.structure.intro.text}"</p>
                    <p className="mt-2 text-sm text-slate-600">{mockAnalysis.structure.intro.analysis}</p>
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
                        {mockAnalysis.structure.main.effectiveness}
                      </span>
                    </div>
                    <p className="text-lg font-semibold text-slate-900">"{mockAnalysis.structure.main.text}"</p>
                    <p className="mt-2 text-sm text-slate-600">{mockAnalysis.structure.main.analysis}</p>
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
                        {mockAnalysis.structure.cta.effectiveness}
                      </span>
                    </div>
                    <p className="text-lg font-semibold text-slate-900">"{mockAnalysis.structure.cta.text}"</p>
                    <p className="mt-2 text-sm text-slate-600">{mockAnalysis.structure.cta.analysis}</p>
                  </div>
                </div>
              </div>
            </div>
          )}

          {activeTab === 'psychology' && (
            <div className="grid grid-cols-2 gap-4">
              {mockAnalysis.psychology.map((item) => (
                <div key={item.type} className="bg-gradient-to-br from-purple-50 to-pink-50 rounded-xl p-5 border border-purple-200">
                  <div className="flex items-center justify-between mb-3">
                    <span className="font-bold text-slate-900">{item.type}</span>
                    <span className="text-sm font-medium text-purple-600">{item.score}%</span>
                  </div>
                  <div className="w-full bg-purple-200 rounded-full h-2 mb-2">
                    <div 
                      className="bg-purple-600 h-2 rounded-full" 
                      style={{ width: `${item.score}%` }}
                    />
                  </div>
                  <p className="text-sm text-slate-600">{item.description}</p>
                </div>
              ))}
            </div>
          )}

          {activeTab === 'patterns' && (
            <div className="space-y-4">
              {mockAnalysis.patterns.map((pattern) => (
                <div key={pattern.name} className="bg-slate-50 rounded-xl p-4 border border-slate-200 flex items-center justify-between">
                  <div>
                    <h3 className="font-semibold text-slate-900">{pattern.name}</h3>
                    <p className="text-sm text-slate-500">Frequency: {pattern.frequency}</p>
                  </div>
                  <span className="bg-green-100 text-green-700 px-3 py-1 rounded-full text-sm font-medium">
                    {pattern.engagement}
                  </span>
                </div>
              ))}
            </div>
          )}

          {activeTab === 'opportunities' && (
            <div className="space-y-4">
              {mockAnalysis.opportunities.map((opp, i) => (
                <div key={i} className="bg-gradient-to-r from-indigo-50 to-purple-50 rounded-xl p-5 border border-indigo-200">
                  <div className="flex items-start justify-between mb-3">
                    <h3 className="font-bold text-slate-900">{opp.title}</h3>
                    <span className={`px-3 py-1 rounded-full text-xs font-medium ${
                      opp.potential === 'High' ? 'bg-green-100 text-green-700' : 'bg-amber-100 text-amber-700'
                    }`}>
                      {opp.potential} Potential
                    </span>
                  </div>
                  <p className="text-sm text-slate-600 mb-3">{opp.gap}</p>
                  <div className="bg-white rounded-lg p-3 border border-indigo-100">
                    <div className="flex items-center gap-2 mb-1">
                      <Lightbulb className="w-4 h-4 text-amber-500" />
                      <span className="text-sm font-medium text-slate-700">Recommendation</span>
                    </div>
                    <p className="text-sm text-slate-600">{opp.recommendation}</p>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>
      </div>
    </div>
  )
}
