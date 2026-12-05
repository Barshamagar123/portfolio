import { useEffect, useState } from 'react'
import {
  createProject,
  updateProject,
  uploadCoverImage,
  uploadGalleryImage,
  getProjectSuggestions,
  type Project,
  type ProjectInput,
  type ProjectSuggestions,
} from '../../api/userProjects'
import ProjectImageUpload from './ProjectImageUpload'
import TagsInput from './TagsInput'
import { colors, fonts, radius, motion } from '../../styles/theme'
import { buttonStyles, inputStyles } from '../../styles/components'

interface Props {
  open: boolean
  editing: Project | null
  onClose: () => void
  onSuccess: () => void
}

const EMPTY: ProjectInput = {
  title: '',
  description: '',
  link: '',
  githubUrl: '',
  tags: [],
  category: '',
  isFeatured: false,
  isPublished: true,
  fullDescription: '',
  problem: '',
  solution: '',
  role: '',
  duration: '',
  clientName: '',
  demoUrl: '',
  docsUrl: '',
}

type Tab = 'basic' | 'details' | 'gallery'

export default function ProjectModal({ open, editing, onClose, onSuccess }: Props) {
  const [tab, setTab] = useState<Tab>('basic')
  const [form, setForm] = useState<ProjectInput>(EMPTY)
  const [coverUrl, setCoverUrl] = useState<string | null>(null)
  const [pendingCover, setPendingCover] = useState<File | null>(null)
  const [suggestions, setSuggestions] = useState<ProjectSuggestions>({ tags: [], categories: [] })
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState('')

  useEffect(() => {
    if (!open) return

    getProjectSuggestions().then(setSuggestions).catch(() => {})

    if (editing) {
      setForm({
        title: editing.title,
        description: editing.description || '',
        link: editing.link || '',
        githubUrl: editing.githubUrl || '',
        tags: editing.tags || [],
        category: editing.category || '',
        isFeatured: editing.isFeatured,
        isPublished: editing.isPublished,
        fullDescription: editing.fullDescription || '',
        problem: editing.problem || '',
        solution: editing.solution || '',
        role: editing.role || '',
        duration: editing.duration || '',
        clientName: editing.clientName || '',
        demoUrl: editing.demoUrl || '',
        docsUrl: editing.docsUrl || '',
      })
      setCoverUrl(editing.imageUrl || null)
    } else {
      setForm(EMPTY)
      setCoverUrl(null)
    }
    setPendingCover(null)
    setError('')
    setTab('basic')
  }, [editing, open])

  function update<K extends keyof ProjectInput>(key: K, value: ProjectInput[K]) {
    setForm((f) => ({ ...f, [key]: value }))
  }

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault()
    if (!form.title?.trim()) {
      setError('Project title is required')
      setTab('basic')
      return
    }
    setLoading(true)
    setError('')

    try {
      let projectId = editing?.id

      if (editing) {
        await updateProject(editing.id, form)
      } else {
        const created = await createProject(form)
        projectId = created.id
      }

      // Upload pending cover after project created
      if (pendingCover && projectId) {
        try {
          await uploadCoverImage(projectId, pendingCover)
        } catch (err) {
          console.error('Cover upload failed:', err)
        }
      }

      onSuccess()
      onClose()
    } catch (err: any) {
      setError(err.response?.data?.error || 'Failed to save project')
    } finally {
      setLoading(false)
    }
  }

  if (!open) return null

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-[#171816]/70 backdrop-blur-sm"
      onClick={onClose}
    >
      <div
        className={`w-full max-w-3xl bg-white ${radius.xl} border border-[#D8D7CF] overflow-hidden max-h-[90vh] flex flex-col`}
        onClick={(e) => e.stopPropagation()}
      >
        {/* Header */}
        <div className="bg-[#171816] px-6 py-5 text-[#F5F4EF] flex items-center justify-between">
          <div>
            <h2 className={`${fonts.heading} text-[18px] font-semibold`}>
              {editing ? 'Edit Project' : 'Add Project'}
            </h2>
            <p className={`${fonts.mono} text-[11px] uppercase tracking-wider text-[#7C8066] mt-1`}>
              Showcase your work
            </p>
          </div>
          <button
            onClick={onClose}
            className={`w-8 h-8 ${radius.sm} bg-[#333530] hover:bg-[#7C8066] ${motion.fast}`}
          >
            ✕
          </button>
        </div>

        {/* Tabs */}
        <div className="flex border-b border-[#D8D7CF] bg-white px-6">
          {(['basic', 'details', 'gallery'] as Tab[]).map((t) => (
            <button
              key={t}
              type="button"
              onClick={() => setTab(t)}
              className={`px-4 py-3 text-[13px] font-medium ${motion.fast} border-b-2 ${
                tab === t
                  ? 'border-[#171816] text-[#171816]'
                  : 'border-transparent text-[#777870] hover:text-[#171816]'
              }`}
            >
              {t === 'basic' && 'Basic Info'}
              {t === 'details' && 'Details'}
              {t === 'gallery' && 'Gallery'}
            </button>
          ))}
        </div>

        <form onSubmit={handleSubmit} className="flex-1 overflow-y-auto">
          <div className="p-6 space-y-4">
            {error && (
              <div className={`bg-[#F7EBEB] border border-[#C84444]/30 text-[#C84444] p-3 ${radius.md} text-[14px]`}>
                {error}
              </div>
            )}

            {/* TAB: Basic */}
            {tab === 'basic' && (
              <div className="space-y-4">
                <div>
                  <label className={`block text-[13px] font-medium ${colors.text} mb-2`}>
                    Project Title <span className="text-[#C84444]">*</span>
                  </label>
                  <input
                    type="text"
                    required
                    value={form.title}
                    onChange={(e) => update('title', e.target.value)}
                    placeholder="E-Commerce Platform"
                    className={inputStyles.base}
                  />
                </div>

                <div>
                  <label className={`block text-[13px] font-medium ${colors.text} mb-2`}>
                    Short Description
                  </label>
                  <textarea
                    rows={2}
                    value={form.description}
                    onChange={(e) => update('description', e.target.value)}
                    placeholder="A full-stack shop built with React and Node.js"
                    className={inputStyles.base}
                  />
                  <p className={`${fonts.mono} text-[11px] ${colors.textSubtle} mt-1.5`}>
                    {form.description?.length || 0}/500
                  </p>
                </div>

                <ProjectImageUpload
                  projectId={editing?.id || null}
                  currentUrl={coverUrl}
                  onUploadSuccess={(url) => setCoverUrl(url || null)}
                  onPendingFile={(file) => setPendingCover(file)}
                />

                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div>
                    <label className={`block text-[13px] font-medium ${colors.text} mb-2`}>
                      Live URL
                    </label>
                    <input
                      type="url"
                      value={form.link}
                      onChange={(e) => update('link', e.target.value)}
                      placeholder="https://myshop.com"
                      className={inputStyles.base}
                    />
                  </div>
                  <div>
                    <label className={`block text-[13px] font-medium ${colors.text} mb-2`}>
                      GitHub URL
                    </label>
                    <input
                      type="url"
                      value={form.githubUrl}
                      onChange={(e) => update('githubUrl', e.target.value)}
                      placeholder="https://github.com/user/repo"
                      className={inputStyles.base}
                    />
                  </div>
                </div>

                <div>
                  <label className={`block text-[13px] font-medium ${colors.text} mb-2`}>
                    Category
                  </label>
                  <input
                    type="text"
                    list="project-categories"
                    value={form.category}
                    onChange={(e) => update('category', e.target.value)}
                    placeholder="Web App"
                    className={inputStyles.base}
                  />
                  <datalist id="project-categories">
                    {suggestions.categories.map((c) => (
                      <option key={c} value={c} />
                    ))}
                  </datalist>
                  {suggestions.categories.length > 0 && (
                    <div className="flex flex-wrap gap-1.5 mt-2">
                      {suggestions.categories.slice(0, 6).map((c) => (
                        <button
                          key={c}
                          type="button"
                          onClick={() => update('category', c)}
                          className={`text-[11px] px-2 py-1 ${radius.sm} border ${motion.fast} ${
                            form.category === c
                              ? 'bg-[#171816] text-white border-[#171816]'
                              : 'bg-white text-[#777870] border-[#D8D7CF] hover:border-[#171816]'
                          }`}
                        >
                          {c}
                        </button>
                      ))}
                    </div>
                  )}
                </div>

                <div>
                  <label className={`block text-[13px] font-medium ${colors.text} mb-2`}>
                    Tech Tags
                  </label>
                  <TagsInput
                    value={form.tags || []}
                    onChange={(tags) => update('tags', tags)}
                    suggestions={suggestions.tags}
                    placeholder="Add a tag (e.g. React)"
                  />
                </div>

                <div className="flex flex-col gap-2 pt-2">
                  <label className="flex items-center gap-2.5 cursor-pointer">
                    <input
                      type="checkbox"
                      checked={form.isPublished}
                      onChange={(e) => update('isPublished', e.target.checked)}
                      className="w-4 h-4 rounded-[3px] border-[#D8D7CF] text-[#7C8066] focus:ring-[#7C8066]"
                    />
                    <span className={`text-[13px] ${colors.text}`}>Published (visible on portfolio)</span>
                  </label>
                  <label className="flex items-center gap-2.5 cursor-pointer">
                    <input
                      type="checkbox"
                      checked={form.isFeatured}
                      onChange={(e) => update('isFeatured', e.target.checked)}
                      className="w-4 h-4 rounded-[3px] border-[#D8D7CF] text-[#7C8066] focus:ring-[#7C8066]"
                    />
                    <span className={`text-[13px] ${colors.text}`}>Featured (highlight on portfolio)</span>
                  </label>
                </div>
              </div>
            )}

            {/* TAB: Details */}
            {tab === 'details' && (
              <div className="space-y-4">
                <div>
                  <label className={`block text-[13px] font-medium ${colors.text} mb-2`}>
                    Full Description
                  </label>
                  <textarea
                    rows={6}
                    value={form.fullDescription}
                    onChange={(e) => update('fullDescription', e.target.value)}
                    placeholder="A comprehensive case study of what this project is..."
                    className={inputStyles.base}
                  />
                  <p className={`${fonts.mono} text-[11px] ${colors.textSubtle} mt-1.5`}>
                    {form.fullDescription?.length || 0}/5000
                  </p>
                </div>

                <div>
                  <label className={`block text-[13px] font-medium ${colors.text} mb-2`}>
                    The Problem
                  </label>
                  <textarea
                    rows={3}
                    value={form.problem}
                    onChange={(e) => update('problem', e.target.value)}
                    placeholder="What problem did this project solve?"
                    className={inputStyles.base}
                  />
                </div>

                <div>
                  <label className={`block text-[13px] font-medium ${colors.text} mb-2`}>
                    The Solution
                  </label>
                  <textarea
                    rows={3}
                    value={form.solution}
                    onChange={(e) => update('solution', e.target.value)}
                    placeholder="How did you solve it?"
                    className={inputStyles.base}
                  />
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div>
                    <label className={`block text-[13px] font-medium ${colors.text} mb-2`}>
                      Your Role
                    </label>
                    <input
                      type="text"
                      value={form.role}
                      onChange={(e) => update('role', e.target.value)}
                      placeholder="Full-stack Developer"
                      className={inputStyles.base}
                    />
                  </div>
                  <div>
                    <label className={`block text-[13px] font-medium ${colors.text} mb-2`}>
                      Duration
                    </label>
                    <input
                      type="text"
                      value={form.duration}
                      onChange={(e) => update('duration', e.target.value)}
                      placeholder="3 months"
                      className={inputStyles.base}
                    />
                  </div>
                </div>

                <div>
                  <label className={`block text-[13px] font-medium ${colors.text} mb-2`}>
                    Client Name (optional)
                  </label>
                  <input
                    type="text"
                    value={form.clientName}
                    onChange={(e) => update('clientName', e.target.value)}
                    placeholder="Acme Corp"
                    className={inputStyles.base}
                  />
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div>
                    <label className={`block text-[13px] font-medium ${colors.text} mb-2`}>
                      Demo URL
                    </label>
                    <input
                      type="url"
                      value={form.demoUrl}
                      onChange={(e) => update('demoUrl', e.target.value)}
                      placeholder="https://youtube.com/watch?v=..."
                      className={inputStyles.base}
                    />
                  </div>
                  <div>
                    <label className={`block text-[13px] font-medium ${colors.text} mb-2`}>
                      Docs URL
                    </label>
                    <input
                      type="url"
                      value={form.docsUrl}
                      onChange={(e) => update('docsUrl', e.target.value)}
                      placeholder="https://docs.example.com"
                      className={inputStyles.base}
                    />
                  </div>
                </div>
              </div>
            )}

            {/* TAB: Gallery */}
            {tab === 'gallery' && (
              <div className="space-y-4">
                <p className={`text-[13px] ${colors.textMuted}`}>
                  Upload additional images to showcase different views of your project.
                  {!editing && ' Save the project first to add gallery images.'}
                </p>
                {editing ? (
                  <GalleryUploader
                    projectId={editing.id}
                    images={editing.galleryImages}
                    onChange={onSuccess}
                  />
                ) : (
                  <div className={`bg-[#F5F4EF] ${radius.md} p-8 text-center border border-[#D8D7CF]`}>
                    <p className={`text-[13px] ${colors.textMuted}`}>
                      Create the project first, then come back to add gallery images.
                    </p>
                  </div>
                )}
              </div>
            )}
          </div>

          {/* Footer */}
          <div className={`sticky bottom-0 bg-white px-6 py-4 border-t border-[#D8D7CF] flex gap-3`}>
            <button
              type="submit"
              disabled={loading}
              className={`flex-1 ${buttonStyles.primary}`}
            >
              {loading ? 'Saving...' : editing ? 'Save Changes' : 'Create Project'}
            </button>
            <button
              type="button"
              onClick={onClose}
              disabled={loading}
              className={buttonStyles.secondary}
            >
              Cancel
            </button>
          </div>
        </form>
      </div>
    </div>
  )
}

// ─── Gallery Uploader sub-component ───
import { useRef } from 'react'
import { uploadGalleryImage, deleteGalleryImage, type ProjectImage } from '../../api/userProjects'

function GalleryUploader({
  projectId,
  images,
  onChange,
}: {
  projectId: string
  images: ProjectImage[]
  onChange: () => void
}) {
  const inputRef = useRef<HTMLInputElement>(null)
  const [uploading, setUploading] = useState(false)

  async function handleFiles(files: FileList) {
    setUploading(true)
    try {
      for (const file of Array.from(files)) {
        await uploadGalleryImage(projectId, file)
      }
      onChange()
    } catch (err) {
      console.error(err)
    } finally {
      setUploading(false)
    }
  }

  async function handleDelete(imageId: string) {
    if (!confirm('Delete this image?')) return
    try {
      await deleteGalleryImage(projectId, imageId)
      onChange()
    } catch (err) {
      console.error(err)
    }
  }

  return (
    <div>
      <div className="grid grid-cols-2 md:grid-cols-3 gap-3 mb-4">
        {images.map((img) => (
          <div key={img.id} className="relative group aspect-video bg-[#F5F4EF] rounded overflow-hidden">
            <img src={img.url} alt={img.caption || ''} className="w-full h-full object-cover" />
            <button
              type="button"
              onClick={() => handleDelete(img.id)}
              className="absolute top-1 right-1 w-6 h-6 bg-[#C84444] text-white rounded-full opacity-0 group-hover:opacity-100 transition text-xs"
            >
              ×
            </button>
          </div>
        ))}
      </div>

      <button
        type="button"
        onClick={() => inputRef.current?.click()}
        disabled={uploading}
        className={buttonStyles.secondary + ' w-full'}
      >
        {uploading ? 'Uploading...' : '+ Add Gallery Images'}
      </button>

      <input
        ref={inputRef}
        type="file"
        accept="image/*"
        multiple
        onChange={(e) => {
          if (e.target.files?.length) handleFiles(e.target.files)
          e.target.value = ''
        }}
        className="hidden"
      />
    </div>
  )
}