import Link from "next/link"
import { Calendar, ArrowRight } from "lucide-react"
import { cn } from "@/lib/utils"

interface NoticeCardProps {
  title: string
  excerpt: string
  date: string
  category: "Exam" | "Holiday" | "Event" | string
  slug: string
  className?: string
}

const categoryStyles: Record<string, string> = {
  Exam: "bg-destructive/10 text-destructive",
  Holiday: "bg-success/10 text-success",
  Event: "bg-accent/20 text-accent-foreground",
}

export function NoticeCard({
  title,
  excerpt,
  date,
  category,
  slug,
  className,
}: NoticeCardProps) {
  const formattedDate = new Date(date).toLocaleDateString("en-IN", {
    day: "numeric",
    month: "short",
    year: "numeric",
  })

  return (
    <article
      className={cn(
        "group relative flex flex-col rounded-lg border bg-card p-6 transition-all hover:shadow-md hover:border-accent/50",
        className
      )}
    >
      <div className="flex items-start justify-between gap-4">
        <span
          className={cn(
            "inline-flex rounded-full px-3 py-1 text-xs font-medium",
            categoryStyles[category] || "bg-muted text-muted-foreground"
          )}
        >
          {category}
        </span>
        <time
          dateTime={date}
          className="flex items-center gap-1.5 text-sm text-muted-foreground"
        >
          <Calendar className="h-3.5 w-3.5" />
          {formattedDate}
        </time>
      </div>
      <h3 className="mt-4 font-serif text-lg font-semibold leading-snug text-foreground group-hover:text-accent transition-colors">
        <Link href={`/notices/${slug}`} className="focus-ring rounded">
          <span className="absolute inset-0" aria-hidden="true" />
          {title}
        </Link>
      </h3>
      <p className="mt-2 flex-1 text-sm text-muted-foreground line-clamp-2">
        {excerpt}
      </p>
      <div className="mt-4 flex items-center text-sm font-medium text-accent">
        Read more
        <ArrowRight className="ml-1 h-4 w-4 transition-transform group-hover:translate-x-1" />
      </div>
    </article>
  )
}
