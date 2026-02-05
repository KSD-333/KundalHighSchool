import { User } from "lucide-react"
import { cn } from "@/lib/utils"

interface FacultyCardProps {
  name: string
  designation: string
  department: string
  qualification: string
  experience: string
  image?: string
  className?: string
}

export function FacultyCard({
  name,
  designation,
  department,
  qualification,
  experience,
  image,
  className,
}: FacultyCardProps) {
  return (
    <article
      className={cn(
        "group flex flex-col rounded-lg border bg-card overflow-hidden transition-all hover:shadow-md",
        className
      )}
    >
      <div className="relative aspect-[4/3] bg-secondary overflow-hidden">
        {image ? (
          <div
            className="h-full w-full bg-cover bg-center transition-transform duration-300 group-hover:scale-105"
            style={{ backgroundImage: `url(${image})` }}
            role="img"
            aria-label={`Photo of ${name}`}
          />
        ) : (
          <div className="flex h-full w-full items-center justify-center">
            <User className="h-16 w-16 text-muted-foreground/50" />
          </div>
        )}
        <div className="absolute bottom-0 left-0 right-0 bg-gradient-to-t from-primary/80 to-transparent p-4 pt-8">
          <span className="inline-block rounded-full bg-accent px-3 py-1 text-xs font-medium text-accent-foreground">
            {department}
          </span>
        </div>
      </div>
      <div className="flex flex-col p-5">
        <h3 className="font-serif text-lg font-semibold text-foreground">
          {name}
        </h3>
        <p className="mt-1 text-sm font-medium text-accent">{designation}</p>
        <dl className="mt-4 space-y-2 text-sm">
          <div className="flex gap-2">
            <dt className="text-muted-foreground">Qualification:</dt>
            <dd className="font-medium text-foreground">{qualification}</dd>
          </div>
          <div className="flex gap-2">
            <dt className="text-muted-foreground">Experience:</dt>
            <dd className="font-medium text-foreground">{experience}</dd>
          </div>
        </dl>
      </div>
    </article>
  )
}
