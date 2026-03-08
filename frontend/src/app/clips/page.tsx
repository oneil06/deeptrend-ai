'use client'

import { useState } from 'react'
import { Scissors, Upload, Link as LinkIcon, Play, Download, Edit3, Clock, Sparkles, Film, CheckCircle } from 'lucide-react'

const mockClips = [
  {
    id: 1,
    title: 'Best Hook',
    startTime: '00:01:20',
    endTime: '00:01:45',
    duration: '25s',
    thumbnail: 'https://picsum.photos/seed/clip1/160/90',
    highlights: ['Emotional peak', 'Strong statement'],
  },
  {
    id: 2,
    title: 'Key Insight',
    startTime: '00:03:42',
    endTime: '00:04:15',
    duration: '33s',
    thumbnail: 'https://picsum.photos/seed/clip2/160/90',
    highlights: ['Value moment', 'Actionable tip'],
  },
  {
    id: 3,
    title: 'Story Segment',
    startTime: '00:07:10',
    endTime: '00:08:02',
    duration: '52s',
    thumbnail: 'https://picsum.photos/seed/clip3/160/90',
    highlights: ['Storytelling', 'Audience connection'],
  },
  {
    id: 4,
    title: 'CTA Moment',
    startTime: '00:12:33',
    endTime: '00:12:58',
    duration: '25s',
    thumbnail: 'https://picsum.photos/seed/clip4/160/90',
    highlights: ['Call to action', 'Engagement prompt'],
  },
]

export default function ClipsPage() {
  const [videoUrl, setVideoUrl] = useState('')
  const [isUploading, setIsUploading] = useState(false)
  const [isProcessing, setIsProcessing] = useState(false)
  const [videoProcessed, setVideoProcessed] = useState(false)
  const [selectedClip, setSelectedClip] = useState<typeof mockClips[0] | null>(null)

  const handleProcess = () => {
    if (!videoUrl.trim()) return
    setIsUploading(true)
    
    setTimeout(() => {
      setIsUploading(false)
      setIsProcessing(true)
      
      setTimeout(() => {
        setIsProcessing(false)
        setVideoProcessed(true)
      }, 3000)
    }, 2000)
  }

  return (
    <div className="space-y-6 animate-fade-in">
      {/* Header */}
      <div>
        <h1 className="text-3xl font-bold text-slate-900">Clip Studio</h1>
        <p className="text-slate-500 mt-1">AI-powered video clipping and editing</p>
      </div>

      {/* Upload Section */}
      <div className="bg-white rounded-2xl border border-slate-200 p-6">
        <h2 className="font-semibold text-slate-900 mb-4">Upload Video</h2>
        
        <div className="flex gap-4">
          <div className="flex-1 relative">
            <LinkIcon className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-slate-400" />
            <input
              type="text"
              value={videoUrl}
              onChange={(e) => setVideoUrl(e.target.value)}
              placeholder="Paste YouTube URL or video link"
              className="w-full pl-12 pr-4 py-3 bg-slate-50 border border-slate-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-indigo-500"
            />
          </div>
          <button
            onClick={handleProcess}
            disabled={isUploading || isProcessing || !videoUrl.trim()}
            className="px-6 py-3 bg-indigo-600 text-white rounded-xl font-medium hover:bg-indigo-700 transition-colors disabled:opacity-50 flex items-center gap-2"
          >
            {isUploading ? (
              <>
                <Upload className="w-5 h-5 animate-bounce" />
                Uploading...
              </>
            ) : isProcessing ? (
              <>
                <Sparkles className="w-5 h-5 animate-pulse" />
                Processing...
              </>
            ) : (
              <>
                <Scissors className="w-5 h-5" />
                Process Video
              </>
            )}
          </button>
        </div>

        {/* Upload Zone */}
        <div className="mt-4 border-2 border-dashed border-slate-200 rounded-xl p-8 text-center hover:bg-slate-50 transition-colors cursor-pointer">
          <Upload className="w-10 h-10 text-slate-300 mx-auto mb-2" />
          <p className="text-slate-600 font-medium">or drop a video file here</p>
          <p className="text-sm text-slate-400 mt-1">MP4, MOV, WebM up to 2GB</p>
        </div>
      </div>

      {/* Results */}
      {videoProcessed && (
        <div className="grid grid-cols-3 gap-6">
          {/* Clips List */}
          <div className="col-span-2 space-y-4">
            <h2 className="font-semibold text-slate-900">Detected Clips ({mockClips.length})</h2>
            
            <div className="space-y-3">
              {mockClips.map((clip) => (
                <div 
                  key={clip.id}
                  onClick={() => setSelectedClip(clip)}
                  className={`bg-white rounded-xl border-2 p-3 cursor-pointer transition-all hover:shadow-md ${
                    selectedClip?.id === clip.id 
                      ? 'border-indigo-500 shadow-md' 
                      : 'border-slate-200 hover:border-slate-300'
                  }`}
                >
                  <div className="flex gap-4">
                    {/* Thumbnail */}
                    <div className="relative w-40 aspect-video bg-slate-100 rounded-lg overflow-hidden flex-shrink-0">
                      <img 
                        src={clip.thumbnail} 
                        alt={clip.title}
                        className="w-full h-full object-cover"
                      />
                      <div className="absolute inset-0 bg-black/30 flex items-center justify-center opacity-0 hover:opacity-100 transition-opacity">
                        <Play className="w-8 h-8 text-white" />
                      </div>
                      <div className="absolute bottom-1 right-1 bg-black/70 text-white text-xs px-1.5 py-0.5 rounded">
                        {clip.duration}
                      </div>
                    </div>

                    {/* Info */}
                    <div className="flex-1 min-w-0">
                      <div className="flex items-start justify-between">
                        <div>
                          <h3 className="font-semibold text-slate-900">{clip.title}</h3>
                          <p className="text-sm text-slate-500 mt-1 flex items-center gap-2">
                            <Clock className="w-3 h-3" />
                            {clip.startTime} → {clip.endTime}
                          </p>
                        </div>
                        <div className="flex gap-2">
                          <button className="p-2 bg-slate-100 rounded-lg hover:bg-slate-200 transition-colors">
                            <Edit3 className="w-4 h-4 text-slate-600" />
                          </button>
                          <button className="p-2 bg-indigo-100 rounded-lg hover:bg-indigo-200 transition-colors">
                            <Download className="w-4 h-4 text-indigo-600" />
                          </button>
                        </div>
                      </div>
                      
                      {/* Highlights */}
                      <div className="flex flex-wrap gap-1 mt-2">
                        {clip.highlights.map((highlight, i) => (
                          <span 
                            key={i}
                            className="px-2 py-0.5 bg-green-100 text-green-700 text-xs rounded-full"
                          >
                            {highlight}
                          </span>
                        ))}
                      </div>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Editor Panel */}
          <div className="space-y-4">
            <h2 className="font-semibold text-slate-900">Clip Editor</h2>
            
            {selectedClip ? (
              <div className="bg-white rounded-2xl border border-slate-200 p-4 space-y-4">
                {/* Preview */}
                <div className="relative aspect-video bg-slate-900 rounded-xl overflow-hidden">
                  <img 
                    src={selectedClip.thumbnail.replace('160/90', '320/180')} 
                    alt={selectedClip.title}
                    className="w-full h-full object-cover opacity-80"
                  />
                  <div className="absolute inset-0 flex items-center justify-center">
                    <button className="w-14 h-14 bg-white/20 backdrop-blur rounded-full flex items-center justify-center hover:bg-white/30 transition-colors">
                      <Play className="w-8 h-8 text-white ml-1" />
                    </button>
                  </div>
                </div>

                {/* Trim Controls */}
                <div>
                  <label className="block text-sm font-medium text-slate-700 mb-2">Trim</label>
                  <div className="flex items-center gap-2">
                    <input 
                      type="text" 
                      value={selectedClip.startTime}
                      className="w-24 px-3 py-2 bg-slate-50 border border-slate-200 rounded-lg text-sm font-mono"
                      readOnly
                    />
                    <span className="text-slate-400">→</span>
                    <input 
                      type="text" 
                      value={selectedClip.endTime}
                      className="w-24 px-3 py-2 bg-slate-50 border border-slate-200 rounded-lg text-sm font-mono"
                      readOnly
                    />
                  </div>
                </div>

                {/* Ratio */}
                <div>
                  <label className="block text-sm font-medium text-slate-700 mb-2">Aspect Ratio</label>
                  <div className="flex gap-2">
                    {[
                      { id: '9:16', label: '9:16', desc: 'TikTok/Reels' },
                      { id: '16:9', label: '16:9', desc: 'YouTube' },
                      { id: '1:1', label: '1:1', desc: 'Square' },
                    ].map((ratio) => (
                      <button
                        key={ratio.id}
                        className={`flex-1 px-3 py-2 rounded-lg text-sm font-medium transition-colors ${
                          ratio.id === '9:16'
                            ? 'bg-indigo-600 text-white'
                            : 'bg-slate-100 text-slate-600 hover:bg-slate-200'
                        }`}
                      >
                        <div>{ratio.label}</div>
                        <div className="text-xs opacity-70">{ratio.desc}</div>
                      </button>
                    ))}
                  </div>
                </div>

                {/* Export */}
                <button className="w-full py-3 bg-gradient-to-r from-indigo-600 to-purple-600 text-white rounded-xl font-medium hover:from-indigo-700 hover:to-purple-700 transition-all flex items-center justify-center gap-2">
                  <Download className="w-5 h-5" />
                  Export Clip
                </button>
              </div>
            ) : (
              <div className="bg-slate-50 rounded-2xl border-2 border-dashed border-slate-200 p-8 text-center">
                <Film className="w-12 h-12 text-slate-300 mx-auto mb-2" />
                <p className="text-slate-500">Select a clip to edit</p>
              </div>
            )}
          </div>
        </div>
      )}

      {/* Processing State */}
      {isProcessing && (
        <div className="bg-white rounded-2xl border border-slate-200 p-12 text-center">
          <div className="w-16 h-16 bg-indigo-100 rounded-full flex items-center justify-center mx-auto mb-4">
            <Sparkles className="w-8 h-8 text-indigo-600 animate-pulse" />
          </div>
          <h3 className="text-xl font-semibold text-slate-900 mb-2">Analyzing Video</h3>
          <p className="text-slate-500 mb-4">Our AI is detecting the best moments...</p>
          
          {/* Progress */}
          <div className="max-w-md mx-auto space-y-2">
            <div className="flex justify-between text-sm text-slate-600">
              <span>Transcribing...</span>
              <span>100%</span>
            </div>
            <div className="w-full bg-slate-100 rounded-full h-2">
              <div className="bg-indigo-600 h-2 rounded-full w-3/4 animate-pulse" />
            </div>
          </div>
        </div>
      )}
    </div>
  )
}
