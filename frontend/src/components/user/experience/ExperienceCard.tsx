
import type { Experience } from '../../../api/experience'
import Badge from '../../../ui/Badge'
import Button from '../../../ui/Button'
import Card from '../../../ui/Card'
import { TrashIcon } from '../../../ui/Icons'



interface Props {
  experience: Experience
  onEdit: (experience: Experience) => void
  onDelete: (experience: Experience) => void
}

function formatDate(date: string | null) {
  if (!date) return 'Not specified'

  const parsed = new Date(date)

  if (Number.isNaN(parsed.getTime())) return 'Not specified'

  return parsed.toLocaleDateString('en-US', {
    month: 'short',
    year: 'numeric',
  })
}

export default function ExperienceCard({
  experience,
  onEdit,
  onDelete,
}: Props) {
  return (
    <Card hover>
      <div className="flex flex-col md:flex-row md:items-start md:justify-between gap-5">
        <div className="flex gap-4 min-w-0">
          <div className="w-12 h-12 shrink-0 rounded-xl bg-[#F0EFE8] flex items-center justify-center text-[#7C8066]">
            <svg
              className="w-6 h-6"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="1.6"
            >
              <rect x="3" y="7" width="18" height="14" rx="2" />
              <path d="M8 7V5a2 2 0 012-2h4a2 2 0 012 2v2M3 12h18" />
            </svg>
          </div>

          <div className="min-w-0">
            <h3 className="text-base font-semibold text-[#171816]">
              {experience.role}
            </h3>

            <p className="text-sm text-[#55574F] mt-1">
              {experience.company}
            </p>

            <p className="text-xs text-[#888980] mt-2">
              {formatDate(experience.startDate)}
              {' — '}
              {experience.isCurrent
                ? 'Present'
                : formatDate(experience.endDate)}
            </p>

            {experience.isCurrent && (
              <div className="mt-3">
                <Badge variant="success">Currently working</Badge>
              </div>
            )}

            {experience.description && (
              <p className="text-sm text-[#777870] mt-4 whitespace-pre-line leading-6">
                {experience.description}
              </p>
            )}
          </div>
        </div>

        <div className="flex items-center gap-2 md:shrink-0">
          <Button
            variant="secondary"
            size="sm"
            onClick={() => onEdit(experience)}
          >
            Edit
          </Button>

          <Button
            variant="danger"
            size="sm"
            leftIcon={<TrashIcon />}
            onClick={() => onDelete(experience)}
          >
            Delete
          </Button>
        </div>
      </div>
    </Card>
  )
}
