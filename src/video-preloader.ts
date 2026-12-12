
import { useSyncExternalStore } from 'react'
import { CONFIG } from './config'

type VideoStatus = 'idle' | 'loading' | 'ready' | 'error'

type VideoSnapshot = {
  status: VideoStatus
  loaded: number
  total: number
  url: string | null
  error: string | null
}

const initialState: VideoSnapshot = {
  status: 'idle',
  loaded: 0,
  total: 0,
  url: null,
  error: null,
}

let snapshot = initialState
let downloadPromise: Promise<string> | null = null

const listeners = new Set<() => void>()

function publish(next: VideoSnapshot) {
  snapshot = next
  listeners.forEach(listener => listener())
}

function subscribe(listener: () => void) {
  listeners.add(listener)
  return () => listeners.delete(listener)
}

function getSnapshot() {
  return snapshot
}

export function useBirthdayVideo() {
  return useSyncExternalStore(subscribe, getSnapshot, getSnapshot)
}

export function startBirthdayVideoDownload(): Promise<string> {
  if (snapshot.status === 'ready' && snapshot.url) {
    return Promise.resolve(snapshot.url)
  }

  if (downloadPromise) {
    return downloadPromise
  }

  publish({
    status: 'loading',
    loaded: 0,
    total: 0,
    url: null,
    error: null,
  })

  downloadPromise = (async () => {
    const response = await fetch(CONFIG.video, {
      cache: 'force-cache',
    })

    if (!response.ok) {
      throw new Error(`Video download failed: HTTP ${response.status}`)
    }

    const total = Number(response.headers.get('content-length')) || 0

    if (!response.body) {
      throw new Error('Streaming response is not supported by this browser.')
    }

    const reader = response.body.getReader()
    const chunks: BlobPart[] = []
    let loaded = 0
    let lastPublishedAt = 0

    while (true) {
      const { done, value } = await reader.read()

      if (done) break
      if (!value) continue

      chunks.push(value as BlobPart)
      loaded += value.byteLength

      const now = Date.now()

      // Limit UI updates to avoid excessive React renders.
      if (now - lastPublishedAt >= 200) {
        publish({
          status: 'loading',
          loaded,
          total,
          url: null,
          error: null,
        })

        lastPublishedAt = now
      }
    }

    const blob = new Blob(chunks, {
      type: 'video/mp4',
    })

    const url = URL.createObjectURL(blob)

    publish({
      status: 'ready',
      loaded,
      total: total || loaded,
      url,
      error: null,
    })

    return url
  })().catch(error => {
    const message = error instanceof Error
      ? error.message
      : 'Unknown video download error'

    publish({
      status: 'error',
      loaded: 0,
      total: 0,
      url: null,
      error: message,
    })

    downloadPromise = null
    throw error
  })

  return downloadPromise
}
