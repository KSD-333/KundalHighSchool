import { FlaskConical, BookOpen, Trophy, Monitor, Bus, Laptop } from "lucide-react"
import type { LucideIcon } from "lucide-react"
import { cn } from "@/lib/utils"

const iconMap: Record<string, LucideIcon> = {
  flask: FlaskConical,
  book: BookOpen,
  trophy: Trophy,
  monitor: Monitor,
  bus: Bus,
  computer: Laptop,
}

interface FacilityCardProps {
  title: string
  description: string
  icon: string
  className?: string
}

export function FacilityCard({
  title,
  description,
  icon,
  className,
}: FacilityCardProps) {
  const Icon = iconMap[icon] || Monitor

  return (
    <article
      className={cn(
        "group relative flex flex-col rounded-lg border bg-card p-6 transition-all hover:shadow-md hover:border-accent/50",
        className
      )}
    >
      <div className="flex h-12 w-12 items-center justify-center rounded-lg bg-accent/10 text-accent transition-colors group-hover:bg-accent group-hover:text-accent-foreground">
        <Icon className="h-6 w-6" />
      </div>
      <h3 className="mt-4 font-serif text-lg font-semibold text-foreground">
        {title}
      </h3>
      <p className="mt-2 text-sm text-muted-foreground leading-relaxed">
        {description}
      </p>
    </article>
  )
}
