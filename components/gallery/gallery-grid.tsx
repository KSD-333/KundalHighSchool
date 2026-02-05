"use client"

import * as React from "react"
import { X, ChevronLeft, ChevronRight, ImageIcon } from "lucide-react"
import { cn } from "@/lib/utils"
import { Button } from "@/components/ui/button"

interface GalleryImage {
  id: string
  src: string
  alt: string
  category: string
}

interface GalleryGridProps {
  images: GalleryImage[]
  className?: string
}

export function GalleryGrid({ images, className }: GalleryGridProps) {
  const [selectedIndex, setSelectedIndex] = React.useState<number | null>(null)

  const openLightbox = (index: number) => setSelectedIndex(index)
  const closeLightbox = () => setSelectedIndex(null)
  const goToPrevious = () => {
    if (selectedIndex !== null) {
      setSelectedIndex((selectedIndex - 1 + images.length) % images.length)
    }
  }
  const goToNext = () => {
    if (selectedIndex !== null) {
      setSelectedIndex((selectedIndex + 1) % images.length)
    }
  }

  // Keyboard navigation
  React.useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (selectedIndex === null) return
      if (e.key === "Escape") closeLightbox()
      if (e.key === "ArrowLeft") goToPrevious()
      if (e.key === "ArrowRight") goToNext()
    }
    window.addEventListener("keydown", handleKeyDown)
    return () => window.removeEventListener("keydown", handleKeyDown)
  }, [selectedIndex])

  return (
    <>
      {/* Grid */}
      <div
        className={cn(
          "grid gap-4 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4",
          className
        )}
      >
        {images.map((image, index) => (
          <button
            key={image.id}
            onClick={() => openLightbox(index)}
            className="group relative aspect-[4/3] overflow-hidden rounded-lg bg-secondary focus-ring"
          >
            <div className="flex h-full w-full items-center justify-center bg-secondary">
              <ImageIcon className="h-12 w-12 text-muted-foreground/30" />
            </div>
            <div className="absolute inset-0 bg-primary/0 transition-colors group-hover:bg-primary/40" />
            <div className="absolute bottom-0 left-0 right-0 bg-gradient-to-t from-primary/80 to-transparent p-4 opacity-0 transition-opacity group-hover:opacity-100">
              <p className="text-sm font-medium text-primary-foreground">
                {image.alt}
              </p>
            </div>
          </button>
        ))}
      </div>

      {/* Lightbox */}
      {selectedIndex !== null && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-primary/95 p-4"
          onClick={closeLightbox}
          role="dialog"
          aria-modal="true"
          aria-label="Image lightbox"
        >
          {/* Close button */}
          <Button
            variant="ghost"
            size="icon"
            className="absolute right-4 top-4 text-primary-foreground hover:bg-primary-foreground/10"
            onClick={closeLightbox}
            aria-label="Close lightbox"
          >
            <X className="h-6 w-6" />
          </Button>

          {/* Navigation */}
          <Button
            variant="ghost"
            size="icon"
            className="absolute left-4 top-1/2 -translate-y-1/2 text-primary-foreground hover:bg-primary-foreground/10"
            onClick={(e) => {
              e.stopPropagation()
              goToPrevious()
            }}
            aria-label="Previous image"
          >
            <ChevronLeft className="h-8 w-8" />
          </Button>
          <Button
            variant="ghost"
            size="icon"
            className="absolute right-4 top-1/2 -translate-y-1/2 text-primary-foreground hover:bg-primary-foreground/10"
            onClick={(e) => {
              e.stopPropagation()
              goToNext()
            }}
            aria-label="Next image"
          >
            <ChevronRight className="h-8 w-8" />
          </Button>

          {/* Image */}
          <div
            className="relative max-h-[80vh] max-w-[90vw] overflow-hidden rounded-lg bg-secondary"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex h-[60vh] w-[80vw] items-center justify-center">
              <ImageIcon className="h-24 w-24 text-muted-foreground/30" />
            </div>
            <div className="absolute bottom-0 left-0 right-0 bg-primary/80 p-4">
              <p className="text-center text-primary-foreground">
                {images[selectedIndex].alt}
              </p>
              <p className="mt-1 text-center text-sm text-primary-foreground/70">
                {selectedIndex + 1} / {images.length}
              </p>
            </div>
          </div>
        </div>
      )}
    </>
  )
}
