'use client'

import { FileText, TrendingUp, Search, Calendar, Download, Eye } from 'lucide-react'

const reports = [
  {
    id: 1,
    title: 'AI Tools Trend Report - March 2026',
    type: 'Trend Analysis',
    date: '2026-03-08',
    insights: 12,
  },
  {
    id: 2,
    title: 'Competitor Analysis: Top 10 Tech YouTubers',
    type: 'Competitor',
    date: '2026-03-05',
    insights: 24,
  },
  {
    id: 3,
    title: 'Viral Content Patterns Q1 2026',
    type: 'Research',
    date: '2026-03-01',
    insights: 18,
  },
]

export default function ReportsPage() {
  return (
    <div className="space-y-6 animate-fade-in">
      <div>
        <h1 className="text-3xl font-bold text-slate-900">Reports</h1>
        <p className="text-slate-500 mt-1">Your saved insights and analyses</p>
      </div>

      <div className="grid grid-cols-3 gap-4">
        {reports.map((report) => (
          <div 
            key={report.id}
            className="bg-white rounded-2xl border border-slate-200 p-6 hover:shadow-md transition-shadow cursor-pointer"
          >
            <div className="flex items-start justify-between mb-4">
              <div className="w-12 h-12 bg-indigo-100 rounded-xl flex items-center justify-center">
                <FileText className="w-6 h-6 text-indigo-600" />
              </div>
              <span className="px-3 py-1 bg-slate-100 text-slate-600 text-xs rounded-full">
                {report.type}
              </span>
            </div>
            <h3 className="font-semibold text-slate-900 mb-2">{report.title}</h3>
            <div className="flex items-center justify-between text-sm text-slate-500">
              <span className="flex items-center gap-1">
                <Calendar className="w-3 h-3" /> {report.date}
              </span>
              <span>{report.insights} insights</span>
            </div>
            <div className="flex gap-2 mt-4">
              <button className="flex-1 py-2 bg-slate-100 text-slate-700 rounded-lg text-sm font-medium hover:bg-slate-200 transition-colors flex items-center justify-center gap-1">
                <Eye className="w-4 h-4" /> View
              </button>
              <button className="px-4 py-2 bg-slate-100 text-slate-700 rounded-lg hover:bg-slate-200 transition-colors">
                <Download className="w-4 h-4" />
              </button>
            </div>
          </div>
        ))}
      </div>
    </div>
  )
}
