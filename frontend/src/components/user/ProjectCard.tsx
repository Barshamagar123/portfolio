import { Link } from 'react-router-dom'
import type { Project } from '../../api/userProjects'
import { colors, fonts, radius, motion } from '../../styles/theme'

interface Props {
  project: Project
  onEdit: () => void
  onDelete: () => void
  onTogglePublish: () => void
}

export default function ProjectCard({ project, onEdit, onDelete, onTogglePublish }: Props) {
  return (
    <div
      className={`group bg-white ${radius.lg} border border-[#D8D7CF] overflow-hidden ${motion.base} hover:border-[#171816]`}
    >
      {/* Cover image */}
      <div className={`relative aspect-video bg-[#F5F4EF] overflow-hidden`}>
        {project.imageUrl ? (
          <img
            src={project.imageUrl}
            alt={project.title}
            className="w-full h-full object-cover transition-transform duration-350 group-hover:scale-[1.02]"
          />
        ) : (
          <div className="w-full h-full flex items-center justify-center">
            <span className={`${fonts.mono} text-[14px] ${colors.accent}`}>
              {project.title.charAt(0)}
            </span>
          </div>
        )}

        {/* Badges */}
        <div className="absolute top-2 left-2 flex flex-col gap-1">
          {project.isFeatured && (
            <span className={`px-2 py-0.5 ${radius.sm} bg-[#171816] ${colors.textOnDark} text-[10px] font-bold uppercase tracking-wide`}>
              ★ Featured
            </span>
          )}
          {!project.isPublished && (
            <span className={`px-2 py-0.5 ${radius.sm} bg-[#777870] ${colors.textOnDark} text-[10px] font-bold uppercase tracking-wide`}>
              Draft
            </span>
          )}
        </div>
      </div>

      {/* Content */}
      <div className="p-5">
        {project.category && (
          <p className={`${fonts.mono} text-[10px] uppercase tracking-wider ${colors.accent} mb-1`}>
            {project.category}
          </p>
        )}
        <h3 className={`${fonts.heading} text-[18px] font-semibold ${colors.text} mb-1`}>
          {project.title}
        </h3>
        {project.description && (
          <p className={`text-[13px] ${colors.textMuted} line-clamp-2 mb-3`}>
            {project.description}
          </p>
        )}

        {project.tags.length > 0 && (
          <div className="flex flex-wrap gap-1 mb-3">
            {project.tags.slice(0, 4).map((tag) => (
              <span key={tag} className={`text-[10px] px-1.5 py-0.5 ${radius.sm} bg-[#F5F4EF] ${colors.textMuted} border border-[#D8D7CF]`}>
                {tag}
              </span>
            ))}
            {project.tags.length > 4 && (
              <span className={`text-[10px] px-1.5 py-0.5 ${colors.textSubtle}`}>
                +{project.tags.length - 4}
              </span>
            )}
          </div>
        )}

        {/* Actions */}
        <div className={`flex flex-wrap gap-1 pt-3 border-t border-[#D8D7CF]`}>
          <button
            onClick={onEdit}
            className={`px-2.5 py-1.5 text-[11px] font-medium ${colors.accent} hover:bg-[#F5F4EF] ${radius.sm} ${motion.fast}`}
          >
            Edit
          </button>
          <button
            onClick={onTogglePublish}
            className={`px-2.5 py-1.5 text-[11px] font-medium ${radius.sm} ${motion.fast} ${
              project.isPublished
                ? `${colors.warning} hover:bg-[#FCF3E5]`
                : `${colors.success} hover:bg-[#E8F3EC]`
            }`}
          >
            {project.isPublished ? 'Unpublish' : 'Publish'}
          </button>
          <button
            onClick={onDelete}
            className={`px-2.5 py-1.5 text-[11px] font-medium ${colors.danger} hover:bg-[#F7EBEB] ${radius.sm} ${motion.fast} ml-auto`}
          >
            Delete
          </button>
        </div>
      </div>
    </div>
  )
}