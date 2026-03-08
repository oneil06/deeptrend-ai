// DeerFlow integration hook
'use client'

import { useState, useCallback } from 'react'

interface UseDeerFlowOptions {
  onSuccess?: (data: any) => void
  onError?: (error: Error) => void
}

export function useDeerFlow(options: UseDeerFlowOptions = {}) {
  const [isLoading, setIsLoading] = useState(false)
  const [error, setError] = useState<Error | null>(null)
  const [data, setData] = useState<any>(null)

  const research = useCallback(async (query: string, sources?: string[]) => {
    setIsLoading(true)
    setError(null)
    try {
      const res = await fetch('/api/research', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ query, sources }),
      })
      const json = await res.json()
      setData(json)
      options.onSuccess?.(json)
      return json
    } catch (err) {
      const error = err as Error
      setError(error)
      options.onError?.(error)
      throw error
    } finally {
      setIsLoading(false)
    }
  }, [options])

  const analyze = useCallback(async (contentUrl: string, contentType: string) => {
    setIsLoading(true)
    setError(null)
    try {
      const res = await fetch('/api/analyze', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ contentUrl, contentType }),
      })
      const json = await res.json()
      setData(json)
      options.onSuccess?.(json)
      return json
    } catch (err) {
      const error = err as Error
      setError(error)
      options.onError?.(error)
      throw error
    } finally {
      setIsLoading(false)
    }
  }, [options])

  const generateScript = useCallback(async (topic: string, platform: string, audience: string) => {
    setIsLoading(true)
    setError(null)
    try {
      const res = await fetch('/api/scripts', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ topic, platform, audience }),
      })
      const json = await res.json()
      setData(json)
      options.onSuccess?.(json)
      return json
    } catch (err) {
      const error = err as Error
      setError(error)
      options.onError?.(error)
      throw error
    } finally {
      setIsLoading(false)
    }
  }, [options])

  const generateThumbnails = useCallback(async (prompt: string, style: string) => {
    setIsLoading(true)
    setError(null)
    try {
      const res = await fetch('/api/thumbnails', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ prompt, style }),
      })
      const json = await res.json()
      setData(json)
      options.onSuccess?.(json)
      return json
    } catch (err) {
      const error = err as Error
      setError(error)
      options.onError?.(error)
      throw error
    } finally {
      setIsLoading(false)
    }
  }, [options])

  const processClips = useCallback(async (videoUrl: string) => {
    setIsLoading(true)
    setError(null)
    try {
      const res = await fetch('/api/clips', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ videoUrl }),
      })
      const json = await res.json()
      setData(json)
      options.onSuccess?.(json)
      return json
    } catch (err) {
      const error = err as Error
      setError(error)
      options.onError?.(error)
      throw error
    } finally {
      setIsLoading(false)
    }
  }, [options])

  return {
    isLoading,
    error,
    data,
    research,
    analyze,
    generateScript,
    generateThumbnails,
    processClips,
  }
}
