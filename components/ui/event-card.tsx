import { Calendar, Clock, MapPin } from "lucide-react"
import { cn } from "@/lib/utils"

interface EventCardProps {
  title: string
  date: string
  time: string
  location: string
  description: string
  className?: string
}

export function EventCard({
  title,
  date,
  time,
  location,
  description,
  className,
}: EventCardProps) {
  const formattedDate = new Date(date).toLocaleDateString("en-IN", {
    day: "numeric",
    month: "long",
    year: "numeric",
  })

  const [day, month] = [
    new Date(date).getDate(),
    new Date(date).toLocaleDateString("en-IN", { month: "short" }),
  ]

  return (
    <article
      className={cn(
        "group flex gap-4 rounded-lg border bg-card p-5 transition-all hover:shadow-md hover:border-accent/50",
        className
      )}
    >
      {/* Date badge */}
      <div className="flex h-16 w-16 shrink-0 flex-col items-center justify-center rounded-lg bg-primary text-primary-foreground">
        <span className="text-2xl font-bold leading-none">{day}</span>
        <span className="mt-1 text-xs uppercase tracking-wider">{month}</span>
      </div>

      {/* Content */}
      <div className="flex-1 min-w-0">
        <h3 className="font-serif text-lg font-semibold text-foreground group-hover:text-accent transition-colors truncate">
          {title}
        </h3>
        <p className="mt-1 text-sm text-muted-foreground line-clamp-2">
          {description}
        </p>
        <div className="mt-3 flex flex-wrap gap-3 text-xs text-muted-foreground">
          <span className="flex items-center gap-1">
            <Clock className="h-3.5 w-3.5" />
            {time}
          </span>
          <span className="flex items-center gap-1">
            <MapPin className="h-3.5 w-3.5" />
            {location}
          </span>
        </div>
      </div>
    </article>
  )
}
