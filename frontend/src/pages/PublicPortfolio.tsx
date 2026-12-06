import { useEffect, useState } from 'react'
import { useParams } from 'react-router-dom'
import { getThemeComponent } from '../components/portfolio/theme-map'
import type { PreviewData } from '../api/userPreview'

export default function PublicPortfolio() {
  const { username } = useParams<{ username: string }>()
  const [data, setData] = useState<PreviewData | null>(null)
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState('')

  useEffect(() => {
    async function load() {
      if (!username) return
      setLoading(true)
      setError('')
      try {
        const res = await fetch(`${import.meta.env.VITE_API_URL}/api/public/${username}`)
        if (!res.ok) {
          if (res.status === 404) {
            setError('Portfolio not found')
          } else {
            setError('Failed to load portfolio')
          }
          return
        }
        const result = await res.json()
        setData(result)
      } catch {
        setError('Failed to load portfolio')
      } finally {
        setLoading(false)
      }
    }
    load()
  }, [username])

  // Set page metadata
  useEffect(() => {
    if (data?.profile.fullName) {
      document.title = `${data.profile.fullName} — Portfolio`
    }
  }, [data])

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-[#F5F4EF]">
        <div className="text-center">
          <div className="w-12 h-12 mx-auto border-4 border-[#7C8066] border-t-transparent rounded-full animate-spin mb-4" />
          <p className="text-[12px] uppercase tracking-wider text-[#777870] font-mono">
            Loading portfolio...
          </p>
        </div>
      </div>
    )
  }

  if (error || !data) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-[#F5F4EF] p-4">
        <div className="bg-white rounded-lg border border-[#D8D7CF] p-8 max-w-md text-center">
          <h1 className="text-[24px] font-bold text-[#171816] mb-2">
            404 — Not Found
          </h1>
          <p className="text-[14px] text-[#777870] mb-6">
            {error || 'This portfolio does not exist.'}
          </p>
          <a
            href="/"
            className="inline-block px-6 py-3 rounded bg-[#171816] text-white text-[14px] font-medium hover:bg-[#333530] transition"
          >
            Back to Home
          </a>
        </div>
      </div>
    )
  }

  // Render the theme
  const ThemeComponent = getThemeComponent(data.settings.themeKey)
  return <ThemeComponent data={data} />
}