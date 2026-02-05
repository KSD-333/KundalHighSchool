import { Check } from "lucide-react"
import { cn } from "@/lib/utils"

interface Step {
  step: number
  title: string
  description: string
}

interface StepperProps {
  steps: Step[]
  currentStep?: number
  className?: string
}

export function Stepper({ steps, currentStep = 0, className }: StepperProps) {
  return (
    <div className={cn("relative", className)}>
      <div className="flex flex-col gap-0 md:flex-row md:justify-between">
        {steps.map((step, index) => {
          const isCompleted = currentStep > step.step
          const isCurrent = currentStep === step.step
          const isLast = index === steps.length - 1

          return (
            <div
              key={step.step}
              className="relative flex flex-1 flex-col items-start md:items-center"
            >
              {/* Connector line */}
              {!isLast && (
                <div
                  className={cn(
                    "absolute left-4 top-10 h-full w-0.5 md:left-1/2 md:top-4 md:h-0.5 md:w-full",
                    isCompleted ? "bg-accent" : "bg-border"
                  )}
                  aria-hidden="true"
                />
              )}

              {/* Step circle */}
              <div
                className={cn(
                  "relative z-10 flex h-8 w-8 items-center justify-center rounded-full border-2 text-sm font-semibold transition-colors",
                  isCompleted
                    ? "border-accent bg-accent text-accent-foreground"
                    : isCurrent
                      ? "border-accent bg-background text-accent"
                      : "border-border bg-background text-muted-foreground"
                )}
              >
                {isCompleted ? (
                  <Check className="h-4 w-4" />
                ) : (
                  <span>{step.step}</span>
                )}
              </div>

              {/* Step content */}
              <div className="mt-3 pb-8 pl-12 md:pb-0 md:pl-0 md:text-center">
                <h4
                  className={cn(
                    "text-sm font-semibold",
                    isCurrent || isCompleted
                      ? "text-foreground"
                      : "text-muted-foreground"
                  )}
                >
                  {step.title}
                </h4>
                <p className="mt-1 text-xs text-muted-foreground max-w-[150px]">
                  {step.description}
                </p>
              </div>
            </div>
          )
        })}
      </div>
    </div>
  )
}
