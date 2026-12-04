
import type { Skill } from '../../api/skills'
import SkillLogoUpload from './SkillLogoUpload'

import { text } from '../../styles/theme'

interface Props {
  skill: Skill
  onEdit: (skill: Skill) => void
  onDelete: (skill: Skill) => void
  onUploadLogo: (skillId: string, file: File) => Promise<void>
  onDeleteLogo: (skillId: string) => Promise<void>
}

export default function SkillCard({
  skill,
  onEdit,
  onDelete,
  onUploadLogo,
  onDeleteLogo,
}: Props) {
  return (
    <article className="group rounded-lg border border-[#E3E2DA] bg-white p-4 transition-all duration-200 hover:border-[#B9BAAA] hover:shadow-sm">

      {/* Main skill information */}
      <div className="flex items-center gap-3">

        {/* Skill logo */}
        <div className="flex h-11 w-11 shrink-0 items-center justify-center overflow-hidden rounded-lg border border-[#EAE9E3] bg-[#F8F8F5]">
          {skill.logoUrl ? (
            <img
              src={skill.logoUrl}
              alt={`${skill.name} logo`}
              className="h-full w-full object-contain p-2"
            />
          ) : (
            <span className="text-lg font-semibold text-[#7C8066]">
              {skill.name.charAt(0).toUpperCase()}
            </span>
          )}
        </div>

        {/* Skill name and category */}
        <div className="min-w-0 flex-1">
          <h3 className="truncate text-sm font-semibold text-[#171816]">
            {skill.name}
          </h3>

          <p className="mt-1 truncate text-xs text-[#85867D]">
            {skill.category || 'Uncategorized'}
          </p>
        </div>

        {/* Actions */}
        <div className="flex shrink-0 items-center gap-1 opacity-100 transition-opacity sm:opacity-0 sm:group-hover:opacity-100">

          <button
            type="button"
            onClick={() => onEdit(skill)}
            title="Edit skill"
            aria-label={`Edit ${skill.name}`}
            className="flex h-8 w-8 items-center justify-center rounded-md text-[#777870] transition-colors hover:bg-[#F2F1EC] hover:text-[#171816]"
          >
            <svg
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="1.7"
              className="h-4 w-4"
            >
              <path
                d="M12 20h9"
                strokeLinecap="round"
              />
              <path
                d="M16.5 3.5a2.12 2.12 0 0 1 3 3L8 18l-4 1 1-4Z"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
            </svg>
          </button>

          <button
            type="button"
            onClick={() => onDelete(skill)}
            title="Delete skill"
            aria-label={`Delete ${skill.name}`}
            className="flex h-8 w-8 items-center justify-center rounded-md text-[#99958E] transition-colors hover:bg-[#FBEFEE] hover:text-[#C84444]"
          >
            <svg
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="1.7"
              className="h-4 w-4"
            >
              <path
                d="M3 6h18"
                strokeLinecap="round"
              />
              <path
                d="M8 6V4h8v2"
                strokeLinecap="round"
              />
              <path
                d="m19 6-1 14H6L5 6"
                strokeLinejoin="round"
              />
              <path
                d="M10 11v5M14 11v5"
                strokeLinecap="round"
              />
            </svg>
          </button>
        </div>
      </div>

      {/* Skill proficiency */}
      <div className="mt-4 flex items-center justify-between border-t border-[#F0EFEA] pt-3">
        <span className="text-[11px] font-medium uppercase tracking-wider text-[#92938A]">
          Proficiency
        </span>

        <span className="rounded-md bg-[#F2F3ED] px-2.5 py-1 text-xs font-medium text-[#626B4E]">
          {skill.level || 'Not specified'}
        </span>
      </div>

      {/* Compact logo management */}
      <details className="mt-3 border-t border-[#F0EFEA] pt-3">
        <summary className="cursor-pointer list-none text-xs font-medium text-[#777870] transition-colors hover:text-[#171816]">
          <span className="flex items-center justify-between">
            Manage logo
            <span className="text-base">⌄</span>
          </span>
        </summary>

        <div className="mt-3">
          <SkillLogoUpload
            logoUrl={skill.logoUrl}
            skillName={skill.name}
            onUpload={(file) => onUploadLogo(skill.id, file)}
            onDelete={() => onDeleteLogo(skill.id)}
          />
        </div>
      </details>

    </article>
  )
}
