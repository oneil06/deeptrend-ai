// DeepTrend AI - State Management (Zustand store)
import { create } from 'zustand'
import { persist } from 'zustand/middleware'
import { TrendingContent, Script, Thumbnail, Clip, Report } from '@/types'

interface AppState {
  // User
  user: any | null
  setUser: (user: any) => void
  
  // Content
  trendingContent: TrendingContent[]
  setTrendingContent: (content: TrendingContent[]) => void
  
  // Scripts
  scripts: Script[]
  addScript: (script: Script) => void
  
  // Thumbnails
  thumbnails: Thumbnail[]
  addThumbnail: (thumbnail: Thumbnail) => void
  
  // Clips
  clips: Clip[]
  addClip: (clip: Clip) => void
  
  // Reports
  reports: Report[]
  addReport: (report: Report) => void
  
  // UI State
  sidebarCollapsed: boolean
  toggleSidebar: () => void
}

export const useStore = create<AppState>()(
  persist(
    (set) => ({
      // User
      user: null,
      setUser: (user) => set({ user }),
      
      // Content
      trendingContent: [],
      setTrendingContent: (content) => set({ trendingContent: content }),
      
      // Scripts
      scripts: [],
      addScript: (script) => set((state) => ({ scripts: [script, ...state.scripts] })),
      
      // Thumbnails
      thumbnails: [],
      addThumbnail: (thumbnail) => set((state) => ({ thumbnails: [thumbnail, ...state.thumbnails] })),
      
      // Clips
      clips: [],
      addClip: (clip) => set((state) => ({ clips: [clip, ...state.clips] })),
      
      // Reports
      reports: [],
      addReport: (report) => set((state) => ({ reports: [report, ...state.reports] })),
      
      // UI
      sidebarCollapsed: false,
      toggleSidebar: () => set((state) => ({ sidebarCollapsed: !state.sidebarCollapsed })),
    }),
    {
      name: 'deeptrend-storage',
    }
  )
)
