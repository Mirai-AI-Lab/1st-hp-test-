interface SectionHeaderProps {
  label: string
  title: string
  lead?: string
  variant?: "default" | "light"
}

export function SectionHeader({
  label,
  title,
  lead,
  variant = "default",
}: SectionHeaderProps) {
  const labelColor = variant === "light" ? "text-white/50" : "text-accent"
  const titleColor = variant === "light" ? "text-white" : "text-primary"
  const leadColor = variant === "light" ? "text-white/80" : "text-muted-foreground"

  return (
    <div className="mb-10 md:mb-14">
      <p
        className={`text-[11px] tracking-[0.2em] uppercase ${labelColor} mb-2`}
      >
        {label}
      </p>
      <h2
        className={`font-serif text-2xl md:text-3xl font-bold tracking-wide ${titleColor} mb-4`}
      >
        {title}
      </h2>
      {lead && (
        <p className={`text-sm md:text-base leading-relaxed ${leadColor}`}>
          {lead}
        </p>
      )}
    </div>
  )
}
