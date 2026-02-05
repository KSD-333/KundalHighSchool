import React from "react"
import { Breadcrumbs } from "./breadcrumbs"

interface PageHeaderProps {
  title: string
  description?: string
  children?: React.ReactNode
}

export function PageHeader({ title, description, children }: PageHeaderProps) {
  return (
    <section className="bg-primary text-primary-foreground">
      <div className="container-wide py-12 md:py-16 lg:py-20">
        <Breadcrumbs className="mb-6 [&_a]:text-primary-foreground/70 [&_a:hover]:text-accent [&_span]:text-primary-foreground [&_svg]:text-primary-foreground/50" />
        <h1 className="font-serif text-3xl font-bold md:text-4xl lg:text-5xl text-balance">
          {title}
        </h1>
        {description && (
          <p className="mt-4 max-w-2xl text-lg text-primary-foreground/80 text-pretty">
            {description}
          </p>
        )}
        {children}
      </div>
    </section>
  )
}
