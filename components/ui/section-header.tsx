import React from "react"
import { cn } from "@/lib/utils"

interface SectionHeaderProps {
  title: string
  description?: string
  align?: "left" | "center"
  className?: string
  children?: React.ReactNode
}

export function SectionHeader({
  title,
  description,
  align = "center",
  className,
  children,
}: SectionHeaderProps) {
  return (
    <div
      className={cn(
        "mb-10 md:mb-12",
        align === "center" && "text-center",
        className
      )}
    >
      <h2 className="font-serif text-2xl font-bold text-foreground md:text-3xl lg:text-4xl text-balance">
        {title}
      </h2>
      {description && (
        <p className="mt-3 text-muted-foreground max-w-2xl text-pretty md:text-lg mx-auto">
          {description}
        </p>
      )}
      {children}
    </div>
  )
}
