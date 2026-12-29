interface SectionHeaderProps {
  eyebrow: string
  title: string
  lead?: string
}

function SectionHeader({ eyebrow, title, lead }: SectionHeaderProps) {
  return (
    <div className="max-w-2xl">
      <p className="flex items-center gap-2.5 text-xs font-semibold tracking-[0.14em] text-accent-text uppercase">
        <span className="h-px w-6 bg-accent" aria-hidden="true" />
        {eyebrow}
      </p>
      <h2 className="mt-4 text-[1.65rem] leading-tight font-semibold tracking-tight text-balance text-text sm:text-[2.1rem]">
        {title}
      </h2>
      {lead && (
        <p className="mt-5 text-base leading-relaxed text-text-muted sm:text-[1.0625rem]">{lead}</p>
      )}
    </div>
  )
}

export default SectionHeader
