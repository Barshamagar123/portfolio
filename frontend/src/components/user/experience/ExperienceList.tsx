
import type { Experience } from '../../../api/experience'
import Badge from '../../../ui/Badge'


import ExperienceCard from './ExperienceCard'

interface Props {
  experiences: Experience[]
  onEdit: (experience: Experience) => void
  onDelete: (experience: Experience) => void
}

export default function ExperienceList({
  experiences,
  onEdit,
  onDelete,
}: Props) {
  return (
    <div className="space-y-4">
      <div className="flex items-center justify-between">
        <h2 className="text-base font-semibold text-[#171816]">
          Your experience
        </h2>

        <Badge variant="neutral">
          {experiences.length}{' '}
          {experiences.length === 1 ? 'position' : 'positions'}
        </Badge>
      </div>

      {experiences.map((experience) => (
        <ExperienceCard
          key={experience.id}
          experience={experience}
          onEdit={onEdit}
          onDelete={onDelete}
        />
      ))}
    </div>
  )
}
