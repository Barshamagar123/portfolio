import type { Skill } from '../../api/skills'
import SkillLogoUpload from './SkillLogoUpload'
import {
  buttonStyles,
  badgeStyles,
  cardStyles,
} from '../../styles/components'
import { motion, text } from '../../styles/theme'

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
    <article
      className={`${cardStyles.base} ${cardStyles.padding} ${cardStyles.hover} ${motion.base} group`}
    >
      <div className="flex items-start justify-between gap-4">
        <div className="flex min-w-0 items-center gap-4">
          <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-md bg-[#F5F4EF] text-lg font-semibold text-[#7C8066]">
            {skill.logoUrl ? (
              <img
                src={skill.logoUrl}
                alt={`${skill.name} logo`}
                className="h-full w-full rounded-md object-contain p-1"
              />
            ) : (
              skill.name.charAt(0).toUpperCase()
            )}
          </div>

          <div className="min-w-0">
            <h3 className={`${text.h4} truncate`}>
              {skill.name}
            </h3>

            <p className={`${text.subtle} mt-1`}>
              {skill.category || 'Uncategorized'}
            </p>
          </div>
        </div>

        <div className="flex shrink-0 items-center gap-1">
          <button
            type="button"
            title="Edit skill"
            onClick={() => onEdit(skill)}
            className={`${buttonStyles.ghost} px-2 py-2 text-sm`}
          >
            Edit
          </button>

          <button
            type="button"
            title="Delete skill"
            onClick={() => onDelete(skill)}
            className="rounded-md px-2 py-2 text-sm text-[#C84444] transition-colors hover:bg-[#F7EBEB]"
          >
            Delete
          </button>
        </div>
      </div>

      <div className="mt-5 flex flex-wrap items-center justify-between gap-3 border-t border-[#D8D7CF] pt-4">
        <div>
          <p className={`${text.subtle} mb-2`}>PROFICIENCY</p>

          {skill.level ? (
            <span className={badgeStyles.primary}>
              {skill.level}
            </span>
          ) : (
            <span className={badgeStyles.neutral}>
              Not specified
            </span>
          )}
        </div>

        <div className="text-right">
          <p className={`${text.subtle} mb-1`}>LOGO</p>
          <span className={text.meta}>
            {skill.logoUrl ? 'Uploaded' : 'Not uploaded'}
          </span>
        </div>
      </div>

      <div className="mt-5 rounded-md bg-[#F5F4EF] p-4">
        <p className={`${text.meta} mb-3`}>Skill logo</p>

        <SkillLogoUpload
          logoUrl={skill.logoUrl}
          skillName={skill.name}
          onUpload={(file) => onUploadLogo(skill.id, file)}
          onDelete={() => onDeleteLogo(skill.id)}
        />
      </div>
    </article>
  )
}