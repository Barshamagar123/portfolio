interface StatCardProps {
  label: string
  value: string | number
  subtitle?: string
}

export default function StatCard({ label, value, subtitle }: StatCardProps) {
  return (
    <div className="bg-white rounded-[8px] border border-[#D8D7CF] p-6 hover:border-[#171816] transition">
      <p className="font-[JetBrains_Mono,monospace] text-[11px] uppercase tracking-wider text-[#7C8066] mb-3">
        {label}
      </p>
      <p className="font-[Manrope,sans-serif] text-[36px] font-semibold leading-none text-[#171816]">
        {value}
      </p>
      {subtitle && (
        <p className="text-[13px] text-[#777870] mt-2">{subtitle}</p>
      )}
    </div>
  )
}