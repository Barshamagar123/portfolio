interface Props {
  onAdd: () => void
}

export default function EducationEmptyState({ onAdd }: Props) {
  return (
    <div className="rounded-xl border border-dashed border-[#C9C8BE] bg-white px-6 py-14 text-center">
      <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-2xl bg-[#EEF0E8] text-2xl text-[#7C8066]">
        ✦
      </div>

      <h3 className="mt-5 text-lg font-semibold text-[#171816]">
        No education added yet
      </h3>

      <p className="mx-auto mt-2 max-w-md text-sm leading-6 text-[#77786F]">
        Add your school, college, university, or other academic background.
        Your education details can then appear on your public portfolio.
      </p>

      <button
        type="button"
        onClick={onAdd}
        className="mt-6 rounded-lg bg-[#171816] px-5 py-2.5 text-sm font-medium text-white transition hover:bg-[#34352F]"
      >
        + Add education
      </button>
    </div>
  )
}