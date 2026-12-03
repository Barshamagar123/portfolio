import type { Skill } from '../../api/skills'
import SkillCard from './SkillCard'
import { text } from '../../styles/theme'

interface Props {
  skills: Skill[]
  onEdit: (skill: Skill) => void
  onDelete: (skill: Skill) => void
  onUploadLogo: (skillId: string, file: File) => Promise<void>
  onDeleteLogo: (skillId: string) => Promise<void>
}

export default function SkillsList({
  skills,
  onEdit,
  onDelete,
  onUploadLogo,
  onDeleteLogo,
}: Props) {
  if (skills.length === 0) {
    return (
      <div className="border border-dashed border-[#D8D7CF] bg-white px-6 py-16 text-center">
        <div className="mx-auto mb-5 flex h-14 w-14 items-center justify-center rounded-full bg-[#F5F4EF] text-2xl text-[#7C8066]">
          ✳
        </div>

        <h3 className={text.h3}>No skills found</h3>

        <p className={`${text.muted} mx-auto mt-2 max-w-sm`}>
          Your skills will appear here once you add your technical
          expertise.
        </p>
      </div>
    )
  }

  const groupedSkills = skills.reduce<Record<string, Skill[]>>(
    (groups, skill) => {
      const category = skill.category?.trim() || 'Other Skills'

      if (!groups[category]) {
        groups[category] = []
      }

      groups[category].push(skill)

      return groups
    },
    {}
  )

  return (
    <div className="space-y-10">
      {Object.entries(groupedSkills).map(([category, items]) => (
        <section key={category}>
          <div className="mb-5 flex items-center justify-between border-b border-[#D8D7CF] pb-3">
            <div>
              <h2 className={text.h3}>{category}</h2>
              <p className={`${text.subtle} mt-1`}>
                Technical expertise
              </p>
            </div>

            <span className="rounded-full bg-white px-3 py-1.5 text-xs text-[#777870]">
              {items.length} {items.length === 1 ? 'skill' : 'skills'}
            </span>
          </div>

          <div className="grid grid-cols-1 gap-5 xl:grid-cols-2">
            {items.map((skill) => (
              <SkillCard
                key={skill.id}
                skill={skill}
                onEdit={onEdit}
                onDelete={onDelete}
                onUploadLogo={onUploadLogo}
                onDeleteLogo={onDeleteLogo}
              />
            ))}
          </div>
        </section>
      ))}
    </div>
  )
}