import { Quote, User } from "lucide-react"
import { cn } from "@/lib/utils"

interface TestimonialCardProps {
  name: string
  role: string
  content: string
  avatar?: string
  className?: string
}

export function TestimonialCard({
  name,
  role,
  content,
  avatar,
  className,
}: TestimonialCardProps) {
  return (
    <article
      className={cn(
        "relative flex flex-col rounded-lg border bg-card p-6 transition-all hover:shadow-md",
        className
      )}
    >
      <Quote className="h-8 w-8 text-accent/30" />
      <blockquote className="mt-4 flex-1 text-foreground leading-relaxed">
        &ldquo;{content}&rdquo;
      </blockquote>
      <div className="mt-6 flex items-center gap-3 border-t pt-4">
        <div className="flex h-10 w-10 items-center justify-center rounded-full bg-secondary">
          {avatar ? (
            <div
              className="h-full w-full rounded-full bg-cover bg-center"
              style={{ backgroundImage: `url(${avatar})` }}
              role="img"
              aria-label={`Photo of ${name}`}
            />
          ) : (
            <User className="h-5 w-5 text-muted-foreground" />
          )}
        </div>
        <div>
          <cite className="not-italic font-semibold text-foreground">{name}</cite>
          <p className="text-sm text-muted-foreground">{role}</p>
        </div>
      </div>
    </article>
  )
}
