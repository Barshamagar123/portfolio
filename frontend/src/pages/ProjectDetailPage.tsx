import { useEffect, useState } from 'react'
import { useParams, Link } from 'react-router-dom'
import { colors, fonts, radius, motion, spacing } from '../styles/theme'
import { buttonStyles } from '../styles/components'
import type { PreviewData } from '../api/userPreview'

type Project = PreviewData['projects'][0]

export default function ProjectDetailPage() {
  const { username, slug } = useParams<{ username: string; slug: string }>()
  const [project, setProject] = useState<Project | null>(null)
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState('')

  useEffect(() => {
    async function load() {
      if (!username || !slug) return
      setLoading(true)
      setError('')
      try {
        const res = await fetch(
          `${import.meta.env.VITE_API_URL}/api/public/${username}/projects/${slug}`
        )
        if (!res.ok) {
          setError('Project not found')
          return
        }
        const result = await res.json()
        setProject(result)
      } catch {
        setError('Failed to load project')
      } finally {
        setLoading(false)
      }
    }
    load()
  }, [username, slug])

  useEffect(() => {
    if (project) document.title = `${project.title} — ${username}`
  }, [project, username])

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-[#F5F4EF]">
        <div className="w-12 h-12 border-4 border-[#7C8066] border-t-transparent rounded-full animate-spin" />
      </div>
    )
  }

  if (error || !project) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-[#F5F4EF] p-4">
        <div className="bg-white rounded-lg border border-[#D8D7CF] p-8 max-w-md text-center">
          <h1 className="text-[24px] font-bold text-[#171816] mb-2">
            Project Not Found
          </h1>
          <Link
            to={`/${username}`}
            className="inline-block mt-6 px-6 py-3 rounded bg-[#171816] text-white text-[14px]"
          >
            ← Back to Portfolio
          </Link>
        </div>
      </div>
    )
  }

  return (
    <div className="min-h-screen bg-[#F5F4EF] text-[#171816]">
      {/* Top bar */}
      <div className="bg-[#171816] text-[#F5F4EF] px-6 py-4">
        <div className="max-w-5xl mx-auto">
          <Link to={`/${username}`} className="text-[13px] hover:text-white transition">
            ← Back to portfolio
          </Link>
        </div>
      </div>

      {/* Hero */}
      <section className="max-w-5xl mx-auto px-6 py-16">
        {project.category && (
          <p className={`${fonts.mono} text-[11px] uppercase tracking-wider ${colors.accent} mb-3`}>
            {project.category}
          </p>
        )}
        <h1 className={`${fonts.heading} text-[clamp(32px,6vw,56px)] font-semibold leading-[1.1] tracking-[-0.02em] ${colors.text}`}>
          {project.title}
        </h1>
        {project.description && (
          <p className={`text-[18px] ${colors.textMuted} mt-4 max-w-2xl leading-relaxed`}>
            {project.description}
          </p>
        )}

        {/* Links */}
        <div className="flex flex-wrap gap-3 mt-8">
          {project.link && (
            <a href={project.link} target="_blank" rel="noopener noreferrer" className={buttonStyles.primary}>
              View Live →
            </a>
          )}
          {project.githubUrl && (
            <a href={project.githubUrl} target="_blank" rel="noopener noreferrer" className={buttonStyles.secondary}>
              GitHub →
            </a>
          )}
        </div>

        {/* Tags */}
        {project.tags.length > 0 && (
          <div className="flex flex-wrap gap-2 mt-6">
            {project.tags.map((t) => (
              <span
                key={t}
                className={`text-[12px] px-3 py-1 ${radius.sm} bg-white border border-[#D8D7CF] ${colors.textMuted}`}
              >
                {t}
              </span>
            ))}
          </div>
        )}
      </section>

      {/* Cover image */}
      {project.imageUrl && (
        <section className="max-w-5xl mx-auto px-6 pb-16">
          <div className="aspect-video rounded-lg overflow-hidden bg-[#D8D7CF]">
            <img
              src={project.imageUrl}
              alt={project.title}
              className="w-full h-full object-cover"
            />
          </div>
        </section>
      )}

      {/* Gallery */}
      {project.galleryImages.length > 0 && (
        <section className="max-w-5xl mx-auto px-6 pb-16">
          <h2 className={`${fonts.heading} text-[28px] font-semibold ${colors.text} mb-6`}>
            Gallery
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {project.galleryImages.map((img) => (
              <figure key={img.id} className="rounded-lg overflow-hidden bg-white border border-[#D8D7CF]">
                <img src={img.url} alt={img.caption || ''} className="w-full h-auto" />
                {img.caption && (
                  <figcaption className={`px-4 py-3 text-[13px] ${colors.textMuted}`}>
                    {img.caption}
                  </figcaption>
                )}
              </figure>
            ))}
          </div>
        </section>
      )}

      {/* Footer */}
      <footer className="max-w-5xl mx-auto px-6 py-12 border-t border-[#D8D7CF]">
        <Link to={`/${username}`} className={`${colors.accent} hover:text-[#171816] transition text-[14px]`}>
          ← View all projects
        </Link>
      </footer>
    </div>
  )
}