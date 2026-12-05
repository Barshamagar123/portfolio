import type { Education } from '../../../api/education'

interface Props {
  education: Education
  onEdit: (education: Education) => void
  onDelete: (education: Education) => void
}

export default function EducationCard({
  education,
  onEdit,
  onDelete,
}: Props) {
  return (
    <article className="rounded-xl border border-[#D8D7CF] bg-white p-5 transition hover:border-[#A6A58F]">
      <div className="flex flex-col justify-between gap-4 sm:flex-row">
        <div className="min-w-0 flex-1">
          <div className="flex flex-wrap items-center gap-2">
            {education.isCurrent && (
              <span className="rounded-full bg-[#EEF0E8] px-2.5 py-1 text-xs font-medium text-[#626B4E]">
                Currently studying
              </span>
            )}

            {!education.isPublished && (
              <span className="rounded-full bg-[#F1F0EC] px-2.5 py-1 text-xs font-medium text-[#77786F]">
                Unpublished
              </span>
            )}
          </div>

          <h3 className="mt-3 text-lg font-semibold text-[#171816]">
            {education.institution}
          </h3>

          {(education.degree || education.fieldOfStudy) && (
            <p className="mt-1 text-sm text-[#55564E]">
              {[education.degree, education.fieldOfStudy]
                .filter(Boolean)
                .join(' · ')}
            </p>
          )}

          {education.year && (
            <p className="mt-2 text-sm font-medium text-[#7C8066]">
              {education.year}
            </p>
          )}

          {education.description && (
            <p className="mt-3 whitespace-pre-line text-sm leading-6 text-[#77786F]">
              {education.description}
            </p>
          )}
        </div>

        <div className="flex shrink-0 items-start gap-2">
          <button
            type="button"
            onClick={() => onEdit(education)}
            className="rounded-lg border border-[#D8D7CF] px-3 py-2 text-sm font-medium text-[#34352F] transition hover:bg-[#F5F4EF]"
          >
            Edit
          </button>

          <button
            type="button"
            onClick={() => onDelete(education)}
            className="rounded-lg border border-red-200 px-3 py-2 text-sm font-medium text-red-600 transition hover:bg-red-50"
          >
            Delete
          </button>
        </div>
      </div>
    </article>
  )
}