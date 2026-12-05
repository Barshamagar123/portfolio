import type { Education } from '../../../api/education'
import EducationCard from './EducationCard'
import EducationEmptyState from './EducationEmptyState'

interface Props {
  educations: Education[]
  onEdit: (education: Education) => void
  onDelete: (education: Education) => void
  onAdd: () => void
}

export default function EducationList({
  educations,
  onEdit,
  onDelete,
  onAdd,
}: Props) {
  if (educations.length === 0) {
    return <EducationEmptyState onAdd={onAdd} />
  }

  return (
    <div className="space-y-4">
      {educations.map((education) => (
        <EducationCard
          key={education.id}
          education={education}
          onEdit={onEdit}
          onDelete={onDelete}
        />
      ))}
    </div>
  )
}