// YouTube Data API v3 service
const API_KEY = 'AIzaSyCvp7xv_qJTmEb3skTj-UXnEBkcgkIPD8I'
const BASE    = 'https://www.googleapis.com/youtube/v3'

// ── helpers ──────────────────────────────────────────────────
async function yt(endpoint, params = {}) {
  const url = new URL(`${BASE}/${endpoint}`)
  url.searchParams.set('key', API_KEY)
  for (const [k, v] of Object.entries(params)) url.searchParams.set(k, v)
  const res = await fetch(url)
  if (!res.ok) throw new Error(`YouTube API error: ${res.status}`)
  return res.json()
}

function mapVideo(item) {
  const id      = typeof item.id === 'string' ? item.id : item.id?.videoId
  const snippet = item.snippet || {}
  const stats   = item.statistics || {}
  const content = item.contentDetails || {}
  return {
    id,
    title:       snippet.title       || 'Untitled',
    description: snippet.description || '',
    thumb:       snippet.thumbnails?.maxres?.url
              || snippet.thumbnails?.high?.url
              || snippet.thumbnails?.medium?.url
              || '',
    channel:     snippet.channelTitle || '',
    channelId:   snippet.channelId    || '',
    published:   snippet.publishedAt  || '',
    views:       Number(stats.viewCount  || 0),
    likes:       Number(stats.likeCount  || 0),
    duration:    content.duration        || '',
    live:        snippet.liveBroadcastContent === 'live',
  }
}

// ── public API ────────────────────────────────────────────────

/** Trending / most-popular videos */
export async function fetchTrending(maxResults = 20, regionCode = 'US', videoCategoryId = '') {
  const params = {
    part:       'snippet,statistics,contentDetails',
    chart:      'mostPopular',
    maxResults,
    regionCode,
  }
  if (videoCategoryId) params.videoCategoryId = videoCategoryId
  const data = await yt('videos', params)
  return (data.items || []).map(mapVideo)
}

/** Search videos */
export async function searchVideos(query, maxResults = 20) {
  const data = await yt('search', {
    part:       'snippet',
    q:          query,
    type:       'video',
    maxResults,
    order:      'relevance',
    safeSearch: 'none',
  })
  const ids = (data.items || []).map(i => i.id?.videoId).filter(Boolean).join(',')
  if (!ids) return []
  const details = await yt('videos', {
    part: 'snippet,statistics,contentDetails',
    id:   ids,
  })
  return (details.items || []).map(mapVideo)
}

/** Videos by category ID */
export async function fetchByCategory(categoryId, maxResults = 20) {
  return fetchTrending(maxResults, 'US', categoryId)
}

/** Videos from a specific channel */
export async function fetchChannelVideos(channelId, maxResults = 12) {
  const data = await yt('search', {
    part:       'snippet',
    channelId,
    type:       'video',
    order:      'date',
    maxResults,
  })
  const ids = (data.items || []).map(i => i.id?.videoId).filter(Boolean).join(',')
  if (!ids) return []
  const details = await yt('videos', {
    part: 'snippet,statistics,contentDetails',
    id:   ids,
  })
  return (details.items || []).map(mapVideo)
}

/** Single video details */
export async function fetchVideo(videoId) {
  const data = await yt('videos', {
    part: 'snippet,statistics,contentDetails',
    id:   videoId,
  })
  return data.items?.[0] ? mapVideo(data.items[0]) : null
}

/** Related videos */
export async function fetchRelated(videoId, maxResults = 12) {
  const data = await yt('search', {
    part:              'snippet',
    relatedToVideoId:  videoId,
    type:              'video',
    maxResults,
  })
  const ids = (data.items || []).map(i => i.id?.videoId).filter(Boolean).join(',')
  if (!ids) return []
  const details = await yt('videos', {
    part: 'snippet,statistics,contentDetails',
    id:   ids,
  })
  return (details.items || []).map(mapVideo)
}

/** Format view count nicely */
export function fmtViews(n) {
  if (n >= 1_000_000) return `${(n / 1_000_000).toFixed(1)}M views`
  if (n >= 1_000)     return `${(n / 1_000).toFixed(0)}K views`
  return `${n} views`
}

/** Format ISO 8601 duration → "1h 23m" */
export function fmtDuration(iso) {
  if (!iso) return ''
  const m = iso.match(/PT(?:(\d+)H)?(?:(\d+)M)?(?:(\d+)S)?/)
  if (!m) return ''
  const h = parseInt(m[1] || 0)
  const min = parseInt(m[2] || 0)
  const s = parseInt(m[3] || 0)
  if (h) return `${h}h ${min}m`
  if (min) return `${min}m ${s}s`
  return `${s}s`
}

/** Format publish date → "3 days ago" */
export function fmtDate(iso) {
  if (!iso) return ''
  const diff = Date.now() - new Date(iso).getTime()
  const d = Math.floor(diff / 86400000)
  if (d === 0) return 'Today'
  if (d === 1) return 'Yesterday'
  if (d < 7)   return `${d} days ago`
  if (d < 30)  return `${Math.floor(d/7)} weeks ago`
  if (d < 365) return `${Math.floor(d/30)} months ago`
  return `${Math.floor(d/365)} years ago`
}

// YouTube video category IDs
export const CATEGORIES = [
  { id: 'trending', label: '🔥 Trending',    categoryId: '' },
  { id: 'film',     label: '🎬 Film & TV',    categoryId: '1'  },
  { id: 'music',    label: '🎵 Music',        categoryId: '10' },
  { id: 'gaming',   label: '🎮 Gaming',       categoryId: '20' },
  { id: 'sports',   label: '⚽ Sports',       categoryId: '17' },
  { id: 'news',     label: '📰 News',         categoryId: '25' },
  { id: 'tech',     label: '💻 Tech',         categoryId: '28' },
  { id: 'comedy',   label: '😂 Comedy',       categoryId: '23' },
  { id: 'education',label: '📚 Education',    categoryId: '27' },
]
