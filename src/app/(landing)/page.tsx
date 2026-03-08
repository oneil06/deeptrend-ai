import Link from 'next/link'
import { ArrowRight, Sparkles, TrendingUp, FileText, Image, Scissors, Brain, Zap } from 'lucide-react'

export default function LandingPage() {
  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-900 via-indigo-950 to-slate-900">
      {/* Hero */}
      <div className="relative overflow-hidden">
        {/* Background pattern */}
        <div className="absolute inset-0 opacity-30">
          <div className="absolute top-20 left-20 w-72 h-72 bg-indigo-500 rounded-full blur-3xl" />
          <div className="absolute bottom-20 right-20 w-96 h-96 bg-purple-500 rounded-full blur-3xl" />
        </div>

        <div className="relative max-w-6xl mx-auto px-6 py-24">
          {/* Logo */}
          <div className="flex items-center gap-3 mb-12">
            <div className="w-12 h-12 bg-gradient-to-br from-indigo-500 to-purple-600 rounded-2xl flex items-center justify-center">
              <Sparkles className="w-7 h-7 text-white" />
            </div>
            <span className="text-2xl font-bold text-white">DeepTrend AI</span>
          </div>

          {/* Hero text */}
          <h1 className="text-5xl md:text-7xl font-bold text-white mb-6 leading-tight">
            Create Viral Content
            <span className="block bg-gradient-to-r from-indigo-400 to-purple-400 bg-clip-text text-transparent">
              in Minutes, Not Hours
            </span>
          </h1>
          <p className="text-xl text-slate-300 mb-10 max-w-2xl">
            AI-powered creator studio. Discover trends, analyze viral content, 
            generate scripts, create thumbnails, and produce clips — all in one place.
          </p>

          <div className="flex gap-4">
            <Link
              href="/"
              className="inline-flex items-center gap-2 px-8 py-4 bg-white text-slate-900 rounded-2xl font-semibold hover:bg-slate-100 transition-colors"
            >
              Get Started <ArrowRight className="w-5 h-5" />
            </Link>
            <button className="inline-flex items-center gap-2 px-8 py-4 bg-slate-800 text-white rounded-2xl font-semibold hover:bg-slate-700 transition-colors border border-slate-700">
              Watch Demo
            </button>
          </div>

          {/* Stats */}
          <div className="flex gap-12 mt-16 text-slate-400">
            <div>
              <p className="text-3xl font-bold text-white">10K+</p>
              <p className="text-sm">Creators</p>
            </div>
            <div>
              <p className="text-3xl font-bold text-white">1M+</p>
              <p className="text-sm">Clips Created</p>
            </div>
            <div>
              <p className="text-3xl font-bold text-white">50M+</p>
              <p className="text-sm">Views Generated</p>
            </div>
          </div>
        </div>
      </div>

      {/* Features */}
      <div className="max-w-6xl mx-auto px-6 py-24">
        <h2 className="text-3xl font-bold text-white text-center mb-16">
          Everything You Need to Go Viral
        </h2>

        <div className="grid md:grid-cols-3 gap-6">
          {[
            {
              icon: TrendingUp,
              title: 'Trend Discovery',
              desc: 'Find viral content before it peaks. Monitor YouTube, TikTok, Instagram, and more.',
              color: 'from-pink-500 to-rose-500',
            },
            {
              icon: Brain,
              title: 'Viral Analysis',
              desc: 'Understand why content goes viral. Analyze hooks, psychology, and patterns.',
              color: 'from-indigo-500 to-purple-500',
            },
            {
              icon: FileText,
              title: 'Script Studio',
              desc: 'Generate scroll-stopping scripts powered by AI. Optimized for each platform.',
              color: 'from-amber-500 to-orange-500',
            },
            {
              icon: Image,
              title: 'Thumbnail Studio',
              desc: 'Create click-worthy thumbnails with AI. Multiple variations in seconds.',
              color: 'from-green-500 to-emerald-500',
            },
            {
              icon: Scissors,
              title: 'Clip Studio',
              desc: 'AI automatically finds the best moments in your videos. Trim, edit, export.',
              color: 'from-blue-500 to-cyan-500',
            },
            {
              icon: Zap,
              title: 'Powered by DeerFlow',
              desc: 'Advanced AI agents research, analyze, and create content automatically.',
              color: 'from-violet-500 to-fuchsia-500',
            },
          ].map((feature, i) => {
            const Icon = feature.icon
            return (
              <div
                key={i}
                className="bg-slate-800/50 border border-slate-700 rounded-2xl p-6 hover:bg-slate-800 transition-colors"
              >
                <div className={`w-12 h-12 bg-gradient-to-br ${feature.color} rounded-xl flex items-center justify-center mb-4`}>
                  <Icon className="w-6 h-6 text-white" />
                </div>
                <h3 className="text-xl font-semibold text-white mb-2">{feature.title}</h3>
                <p className="text-slate-400">{feature.desc}</p>
              </div>
            )
          })}
        </div>
      </div>

      {/* CTA */}
      <div className="max-w-4xl mx-auto px-6 py-24 text-center">
        <h2 className="text-4xl font-bold text-white mb-6">
          Ready to Create Your Next Viral Video?
        </h2>
        <p className="text-xl text-slate-300 mb-10">
          Join thousands of creators using DeepTrend AI to grow their audience.
        </p>
        <Link
          href="/"
          className="inline-flex items-center gap-2 px-10 py-5 bg-gradient-to-r from-indigo-600 to-purple-600 text-white rounded-2xl font-semibold hover:from-indigo-700 hover:to-purple-700 transition-all shadow-lg shadow-indigo-600/30"
        >
          Start Creating Free <ArrowRight className="w-5 h-5" />
        </Link>
      </div>

      {/* Footer */}
      <div className="border-t border-slate-800 py-8">
        <div className="max-w-6xl mx-auto px-6 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="w-8 h-8 bg-gradient-to-br from-indigo-500 to-purple-600 rounded-xl flex items-center justify-center">
              <Sparkles className="w-5 h-5 text-white" />
            </div>
            <span className="text-white font-semibold">DeepTrend AI</span>
          </div>
          <p className="text-slate-500 text-sm">© 2026 DeepTrend AI. Powered by DeerFlow 2.0</p>
        </div>
      </div>
    </div>
  )
}
