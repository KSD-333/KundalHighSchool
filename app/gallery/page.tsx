"use client"

import { useState } from "react"
import { SiteHeader } from "@/components/layout/site-header"
import { SiteFooter } from "@/components/layout/site-footer"
import { PageHeader } from "@/components/layout/page-header"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Dialog, DialogContent, DialogTitle } from "@/components/ui/dialog"
import { VisuallyHidden } from "@radix-ui/react-visually-hidden"
import { ChevronLeft, ChevronRight, X, Grid, LayoutGrid, Play } from "lucide-react"
import { galleryImages, galleryCategories } from "@/lib/data"

// Use galleryImages as galleryItems for this page
const galleryItems = galleryImages

export default function GalleryPage() {
  const [activeCategory, setActiveCategory] = useState("all")
  const [selectedImage, setSelectedImage] = useState<number | null>(null)
  const [viewMode, setViewMode] = useState<"grid" | "masonry">("grid")

  const filteredItems =
    activeCategory === "all"
      ? galleryItems
      : galleryItems.filter((item) => item.category === activeCategory)

  const openLightbox = (index: number) => {
    setSelectedImage(index)
  }

  const closeLightbox = () => {
    setSelectedImage(null)
  }

  const goToPrevious = () => {
    if (selectedImage !== null && selectedImage > 0) {
      setSelectedImage(selectedImage - 1)
    }
  }

  const goToNext = () => {
    if (selectedImage !== null && selectedImage < filteredItems.length - 1) {
      setSelectedImage(selectedImage + 1)
    }
  }

  return (
    <div className="min-h-screen flex flex-col bg-background">
      <SiteHeader />
      <main className="flex-1">
        <PageHeader
          title="Photo Gallery"
          description="Explore moments captured at Academic High & Jr. College - from academic achievements to cultural celebrations and sports events."
          breadcrumbs={[{ label: "Gallery", href: "/gallery" }]}
        />

        {/* Filters & Controls */}
        <section className="py-8 border-b">
          <div className="container-wide">
            <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
              {/* Category Filters */}
              <div className="flex flex-wrap gap-2">
                {galleryCategories.map((category) => (
                  <Button
                    key={category.id}
                    variant={activeCategory === category.id ? "default" : "outline"}
                    size="sm"
                    onClick={() => setActiveCategory(category.id)}
                  >
                    {category.label}
                    <Badge variant="secondary" className="ml-2 text-xs">
                      {category.id === "all"
                        ? galleryItems.length
                        : galleryItems.filter((i) => i.category === category.id).length}
                    </Badge>
                  </Button>
                ))}
              </div>

              {/* View Mode Toggle */}
              <div className="flex items-center gap-2">
                <span className="text-sm text-muted-foreground">View:</span>
                <Button
                  variant={viewMode === "grid" ? "default" : "outline"}
                  size="icon"
                  className="h-8 w-8"
                  onClick={() => setViewMode("grid")}
                  aria-label="Grid view"
                >
                  <Grid className="h-4 w-4" />
                </Button>
                <Button
                  variant={viewMode === "masonry" ? "default" : "outline"}
                  size="icon"
                  className="h-8 w-8"
                  onClick={() => setViewMode("masonry")}
                  aria-label="Masonry view"
                >
                  <LayoutGrid className="h-4 w-4" />
                </Button>
              </div>
            </div>
          </div>
        </section>

        {/* Gallery Grid */}
        <section className="section-padding">
          <div className="container-wide">
            {filteredItems.length === 0 ? (
              <div className="text-center py-16">
                <p className="text-muted-foreground">No images found in this category.</p>
              </div>
            ) : viewMode === "grid" ? (
              <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4">
                {filteredItems.map((item, index) => (
                  <button
                    key={item.id}
                    type="button"
                    onClick={() => openLightbox(index)}
                    className="group relative aspect-square overflow-hidden rounded-lg bg-muted focus:outline-none focus:ring-2 focus:ring-ring focus:ring-offset-2"
                  >
                    <div className="w-full h-full flex items-center justify-center bg-primary/5">
                      <span className="text-6xl font-serif text-primary/20">{index + 1}</span>
                    </div>
                    <div className="absolute inset-0 bg-foreground/0 group-hover:bg-foreground/60 transition-colors flex items-center justify-center">
                      <div className="opacity-0 group-hover:opacity-100 transition-opacity text-center text-primary-foreground p-4">
                        <p className="font-medium text-sm">{item.title}</p>
                        <p className="text-xs mt-1 opacity-80">{item.date}</p>
                      </div>
                    </div>
                    {item.type === "video" && (
                      <div className="absolute top-2 right-2 bg-foreground/80 text-background rounded-full p-1.5">
                        <Play className="h-3 w-3" />
                      </div>
                    )}
                  </button>
                ))}
              </div>
            ) : (
              <div className="columns-2 md:columns-3 lg:columns-4 gap-4 space-y-4">
                {filteredItems.map((item, index) => {
                  const heights = ["aspect-square", "aspect-[3/4]", "aspect-[4/3]", "aspect-[2/3]"]
                  const heightClass = heights[index % heights.length]
                  return (
                    <button
                      key={item.id}
                      type="button"
                      onClick={() => openLightbox(index)}
                      className={`group relative ${heightClass} w-full overflow-hidden rounded-lg bg-muted break-inside-avoid mb-4 focus:outline-none focus:ring-2 focus:ring-ring focus:ring-offset-2`}
                    >
                      <div className="w-full h-full flex items-center justify-center bg-primary/5">
                        <span className="text-6xl font-serif text-primary/20">{index + 1}</span>
                      </div>
                      <div className="absolute inset-0 bg-foreground/0 group-hover:bg-foreground/60 transition-colors flex items-center justify-center">
                        <div className="opacity-0 group-hover:opacity-100 transition-opacity text-center text-primary-foreground p-4">
                          <p className="font-medium text-sm">{item.title}</p>
                          <p className="text-xs mt-1 opacity-80">{item.date}</p>
                        </div>
                      </div>
                    </button>
                  )
                })}
              </div>
            )}
          </div>
        </section>

        {/* Lightbox */}
        <Dialog open={selectedImage !== null} onOpenChange={() => closeLightbox()}>
          <DialogContent className="max-w-4xl w-full p-0 bg-foreground/95 border-none">
            <VisuallyHidden>
              <DialogTitle>Gallery Image View</DialogTitle>
            </VisuallyHidden>
            {selectedImage !== null && (
              <div className="relative">
                <div className="aspect-[16/10] flex items-center justify-center bg-muted/10">
                  <div className="text-center text-primary-foreground">
                    <span className="text-8xl font-serif opacity-30">{selectedImage + 1}</span>
                    <p className="mt-4 text-lg font-medium">{filteredItems[selectedImage]?.title}</p>
                    <p className="text-sm opacity-70">{filteredItems[selectedImage]?.date}</p>
                    <p className="text-sm opacity-50 mt-2">{filteredItems[selectedImage]?.description}</p>
                  </div>
                </div>
                <Button
                  variant="ghost"
                  size="icon"
                  className="absolute top-4 right-4 text-primary-foreground hover:bg-primary-foreground/20"
                  onClick={closeLightbox}
                >
                  <X className="h-5 w-5" />
                  <span className="sr-only">Close</span>
                </Button>
                {selectedImage > 0 && (
                  <Button
                    variant="ghost"
                    size="icon"
                    className="absolute left-4 top-1/2 -translate-y-1/2 text-primary-foreground hover:bg-primary-foreground/20"
                    onClick={goToPrevious}
                  >
                    <ChevronLeft className="h-8 w-8" />
                    <span className="sr-only">Previous</span>
                  </Button>
                )}
                {selectedImage < filteredItems.length - 1 && (
                  <Button
                    variant="ghost"
                    size="icon"
                    className="absolute right-4 top-1/2 -translate-y-1/2 text-primary-foreground hover:bg-primary-foreground/20"
                    onClick={goToNext}
                  >
                    <ChevronRight className="h-8 w-8" />
                    <span className="sr-only">Next</span>
                  </Button>
                )}
                <div className="absolute bottom-4 left-1/2 -translate-x-1/2 text-primary-foreground text-sm opacity-70">
                  {selectedImage + 1} / {filteredItems.length}
                </div>
              </div>
            )}
          </DialogContent>
        </Dialog>

        {/* Video Gallery Section */}
        <section className="section-padding bg-secondary/50">
          <div className="container-wide">
            <div className="text-center mb-12">
              <h2 className="text-3xl font-serif font-bold">Video Gallery</h2>
              <p className="mt-2 text-muted-foreground">Watch highlights from our events and activities</p>
            </div>
            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
              {[
                { title: "Annual Day 2025 Highlights", duration: "5:32" },
                { title: "Science Exhibition", duration: "3:45" },
                { title: "Sports Day Moments", duration: "4:18" },
              ].map((video) => (
                <div key={video.title} className="group relative aspect-video rounded-lg overflow-hidden bg-muted">
                  <div className="w-full h-full flex items-center justify-center bg-primary/10">
                    <div className="text-center">
                      <div className="h-16 w-16 rounded-full bg-foreground/80 flex items-center justify-center mx-auto group-hover:bg-accent transition-colors cursor-pointer">
                        <Play className="h-6 w-6 text-primary-foreground ml-1" />
                      </div>
                      <p className="mt-4 font-medium">{video.title}</p>
                      <p className="text-sm text-muted-foreground">{video.duration}</p>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>
      </main>
      <SiteFooter />
    </div>
  )
}
