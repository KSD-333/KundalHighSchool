import { cn } from "@/lib/utils"

interface StatCardProps {
  label: string
  value: string
  suffix?: string
  className?: string
}

export function StatCard({ label, value, suffix, className }: StatCardProps) {
  return (
    <div
      className={cn(
        "relative flex flex-col items-center justify-center rounded-lg border bg-card p-6 text-center transition-all hover:shadow-md hover:border-accent/50",
        className
      )}
    >
      <div className="font-serif text-4xl font-bold text-foreground md:text-5xl">
        {value}
        {suffix && <span className="text-accent">{suffix}</span>}
      </div>
      <p className="mt-2 text-sm font-medium text-muted-foreground">{label}</p>
    </div>
  )
}
