import Button from "../../../ui/Button"
import Card from "../../../ui/Card"
import { PlusIcon } from "../../../ui/Icons"



interface Props {
  onAdd: () => void
}

export default function ExperienceEmptyState({ onAdd }: Props) {
  return (
    <Card className="text-center" padding="lg">
      <div className="mx-auto w-14 h-14 rounded-2xl bg-[#F0EFE8] flex items-center justify-center text-[#7C8066]">
        <svg
          className="w-7 h-7"
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth="1.6"
        >
          <rect x="3" y="7" width="18" height="14" rx="2" />
          <path d="M8 7V5a2 2 0 012-2h4a2 2 0 012 2v2M3 12h18M10 12v2h4v-2" />
        </svg>
      </div>

      <h2 className="text-lg font-semibold text-[#171816] mt-5">
        No experience added yet
      </h2>

      <p className="text-sm text-[#777870] mt-2 max-w-md mx-auto">
        Your work history will appear here. If you are a student
        or have no professional experience yet, you can leave
        this section empty and add details later.
      </p>

      <div className="mt-6 flex justify-center">
        <Button onClick={onAdd} leftIcon={<PlusIcon />}>
          Add Your First Experience
        </Button>
      </div>
    </Card>
  )
}
