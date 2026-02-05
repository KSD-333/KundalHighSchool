"use client"

import { useState } from "react"
import Link from "next/link"
import { SiteHeader } from "@/components/layout/site-header"
import { SiteFooter } from "@/components/layout/site-footer"
import { PageHeader } from "@/components/layout/page-header"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Input } from "@/components/ui/input"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import {
  Calendar,
  Clock,
  Download,
  Search,
  Bell,
  FileText,
  CalendarDays,
  MapPin,
  ChevronRight,
  Filter,
} from "lucide-react"
import { notices, upcomingEvents, academicCalendar } from "@/lib/data"

// Define local academic calendar if needed

export default function NoticesPage() {
  const [searchQuery, setSearchQuery] = useState("")
  const [selectedCategory, setSelectedCategory] = useState("all")

  const filteredNotices = notices.map((notice) => ({
    ...notice,
    description: notice.content || notice.excerpt,
    time: "10:00 AM",
    isNew: notice.id === "1" || notice.id === "2",
    isPinned: notice.id === "1",
    attachment: notice.id === "2",
    category: notice.category.toLowerCase(),
  })).filter((notice) => {
    const matchesSearch =
      notice.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
      notice.description.toLowerCase().includes(searchQuery.toLowerCase())
    const matchesCategory =
      selectedCategory === "all" || notice.category === selectedCategory
    return matchesSearch && matchesCategory
  })

  const categories = [
    { id: "all", label: "All" },
    { id: "academic", label: "Academic" },
    { id: "exam", label: "Examinations" },
    { id: "event", label: "Events" },
    { id: "holiday", label: "Holidays" },
    { id: "general", label: "General" },
  ]

  const getCategoryColor = (category: string) => {
    const colors: Record<string, string> = {
      academic: "bg-info text-info-foreground",
      exam: "bg-warning text-warning-foreground",
      event: "bg-accent text-accent-foreground",
      holiday: "bg-success text-success-foreground",
      general: "bg-muted text-muted-foreground",
    }
    return colors[category] || "bg-muted text-muted-foreground"
  }

  return (
    <div className="min-h-screen flex flex-col bg-background">
      <SiteHeader />
      <main className="flex-1">
        <PageHeader
          title="Notices & Events"
          description="Stay updated with the latest announcements, circulars, and upcoming events at Academic High & Jr. College."
          breadcrumbs={[{ label: "Notices", href: "/notices" }]}
        />

        <section className="section-padding">
          <div className="container-wide">
            <Tabs defaultValue="notices" className="space-y-8">
              <TabsList className="grid w-full max-w-md grid-cols-3">
                <TabsTrigger value="notices" className="gap-2">
                  <Bell className="h-4 w-4" />
                  Notices
                </TabsTrigger>
                <TabsTrigger value="events" className="gap-2">
                  <CalendarDays className="h-4 w-4" />
                  Events
                </TabsTrigger>
                <TabsTrigger value="calendar" className="gap-2">
                  <Calendar className="h-4 w-4" />
                  Calendar
                </TabsTrigger>
              </TabsList>

              {/* Notices Tab */}
              <TabsContent value="notices" className="space-y-6">
                {/* Search and Filter */}
                <div className="flex flex-col sm:flex-row gap-4">
                  <div className="relative flex-1">
                    <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
                    <Input
                      placeholder="Search notices..."
                      value={searchQuery}
                      onChange={(e) => setSearchQuery(e.target.value)}
                      className="pl-10"
                    />
                  </div>
                  <div className="flex gap-2 overflow-x-auto pb-2 sm:pb-0">
                    {categories.map((cat) => (
                      <Button
                        key={cat.id}
                        variant={selectedCategory === cat.id ? "default" : "outline"}
                        size="sm"
                        onClick={() => setSelectedCategory(cat.id)}
                        className="whitespace-nowrap"
                      >
                        {cat.label}
                      </Button>
                    ))}
                  </div>
                </div>

                {/* Notices List */}
                <div className="space-y-4">
                  {filteredNotices.length === 0 ? (
                    <Card>
                      <CardContent className="py-12 text-center">
                        <FileText className="h-12 w-12 text-muted-foreground/50 mx-auto mb-4" />
                        <p className="text-muted-foreground">No notices found matching your criteria.</p>
                      </CardContent>
                    </Card>
                  ) : (
                    filteredNotices.map((notice) => (
                      <Card key={notice.id} className="group hover:shadow-md transition-shadow">
                        <CardContent className="p-6">
                          <div className="flex flex-col sm:flex-row sm:items-start gap-4">
                            <div className="flex-1">
                              <div className="flex items-center gap-2 mb-2">
                                <Badge className={getCategoryColor(notice.category)}>
                                  {notice.category}
                                </Badge>
                                {notice.isNew && (
                                  <Badge variant="destructive" className="text-xs">
                                    New
                                  </Badge>
                                )}
                                {notice.isPinned && (
                                  <Badge variant="secondary" className="text-xs">
                                    Pinned
                                  </Badge>
                                )}
                              </div>
                              <h3 className="text-lg font-semibold text-foreground group-hover:text-accent transition-colors">
                                {notice.title}
                              </h3>
                              <p className="mt-2 text-sm text-muted-foreground line-clamp-2">
                                {notice.description}
                              </p>
                              <div className="mt-4 flex items-center gap-4 text-xs text-muted-foreground">
                                <span className="flex items-center gap-1">
                                  <Calendar className="h-3 w-3" />
                                  {notice.date}
                                </span>
                                <span className="flex items-center gap-1">
                                  <Clock className="h-3 w-3" />
                                  {notice.time}
                                </span>
                              </div>
                            </div>
                            {notice.attachment && (
                              <Button variant="outline" size="sm" className="shrink-0 bg-transparent">
                                <Download className="h-4 w-4 mr-2" />
                                Download
                              </Button>
                            )}
                          </div>
                        </CardContent>
                      </Card>
                    ))
                  )}
                </div>

                {/* Load More */}
                {filteredNotices.length > 0 && (
                  <div className="text-center">
                    <Button variant="outline">Load More Notices</Button>
                  </div>
                )}
              </TabsContent>

              {/* Events Tab */}
              <TabsContent value="events" className="space-y-6">
                <div className="grid md:grid-cols-2 gap-6">
                  {/* Upcoming Events */}
                  <div>
                    <h3 className="text-xl font-semibold mb-4 flex items-center gap-2">
                      <CalendarDays className="h-5 w-5 text-accent" />
                      Upcoming Events
                    </h3>
                    <div className="space-y-4">
                      {upcomingEvents.map((event) => (
                        <Card key={event.title}>
                          <CardContent className="p-4">
                            <div className="flex gap-4">
                              <div className="h-14 w-14 bg-accent/10 rounded-lg flex flex-col items-center justify-center shrink-0">
                                <span className="text-xs text-accent font-medium">
                                  {event.date.split(" ")[0]}
                                </span>
                                <span className="text-lg font-bold text-accent">
                                  {event.date.split(" ")[1]?.replace(",", "")}
                                </span>
                              </div>
                              <div className="flex-1 min-w-0">
                                <h4 className="font-medium text-foreground truncate">{event.title}</h4>
                                <p className="text-sm text-muted-foreground line-clamp-2 mt-1">
                                  {event.description}
                                </p>
                                <div className="flex items-center gap-3 mt-2 text-xs text-muted-foreground">
                                  <span className="flex items-center gap-1">
                                    <Clock className="h-3 w-3" />
                                    {event.time}
                                  </span>
                                  <span className="flex items-center gap-1">
                                    <MapPin className="h-3 w-3" />
                                    {event.location}
                                  </span>
                                </div>
                              </div>
                            </div>
                          </CardContent>
                        </Card>
                      ))}
                    </div>
                  </div>

                  {/* Past Events */}
                  <div>
                    <h3 className="text-xl font-semibold mb-4">Past Events</h3>
                    <div className="space-y-3">
                      {[
                        { title: "Republic Day Celebration", date: "Jan 26, 2026" },
                        { title: "Science Fair 2026", date: "Jan 15, 2026" },
                        { title: "Winter Sports Meet", date: "Dec 20, 2025" },
                        { title: "Annual Day 2025", date: "Dec 10, 2025" },
                        { title: "Children's Day Program", date: "Nov 14, 2025" },
                      ].map((event) => (
                        <div
                          key={event.title}
                          className="flex items-center justify-between p-3 bg-secondary/50 rounded-lg hover:bg-secondary transition-colors"
                        >
                          <div>
                            <p className="font-medium text-foreground">{event.title}</p>
                            <p className="text-sm text-muted-foreground">{event.date}</p>
                          </div>
                          <ChevronRight className="h-4 w-4 text-muted-foreground" />
                        </div>
                      ))}
                    </div>
                    <Button variant="link" className="mt-4 p-0">
                      View all past events
                    </Button>
                  </div>
                </div>
              </TabsContent>

              {/* Calendar Tab */}
              <TabsContent value="calendar" className="space-y-6">
                <Card>
                  <CardHeader>
                    <CardTitle>Academic Calendar 2025-26</CardTitle>
                    <CardDescription>
                      Important dates, holidays, and events for the academic year
                    </CardDescription>
                  </CardHeader>
                  <CardContent>
                    <div className="space-y-8">
                      {academicCalendar.map((month) => (
                        <div key={month.month}>
                          <h4 className="font-semibold text-lg text-foreground mb-4 pb-2 border-b">
                            {month.month}
                          </h4>
                          <div className="space-y-3">
                            {month.events.map((event, index) => (
                              <div
                                key={index}
                                className="flex items-start gap-4 p-3 rounded-lg hover:bg-secondary/50 transition-colors"
                              >
                                <div className="h-10 w-10 bg-accent/10 rounded flex items-center justify-center shrink-0">
                                  <span className="text-sm font-medium text-accent">{event.date}</span>
                                </div>
                                <div>
                                  <p className="font-medium text-foreground">{event.title}</p>
                                  <Badge
                                    variant="secondary"
                                    className={`mt-1 text-xs ${
                                      event.type === "holiday"
                                        ? "bg-success/10 text-success"
                                        : event.type === "exam"
                                          ? "bg-warning/10 text-warning"
                                          : "bg-info/10 text-info"
                                    }`}
                                  >
                                    {event.type}
                                  </Badge>
                                </div>
                              </div>
                            ))}
                          </div>
                        </div>
                      ))}
                    </div>
                    <div className="mt-8 pt-4 border-t">
                      <Button variant="outline">
                        <Download className="h-4 w-4 mr-2" />
                        Download Full Calendar (PDF)
                      </Button>
                    </div>
                  </CardContent>
                </Card>
              </TabsContent>
            </Tabs>
          </div>
        </section>

        {/* Subscribe Section */}
        <section className="section-padding bg-primary text-primary-foreground">
          <div className="container-wide">
            <div className="max-w-2xl mx-auto text-center">
              <Bell className="h-12 w-12 mx-auto mb-4 text-accent" />
              <h2 className="text-2xl md:text-3xl font-serif font-bold">
                Never Miss an Update
              </h2>
              <p className="mt-4 text-primary-foreground/80">
                Subscribe to receive important notices and event updates directly in your inbox.
              </p>
              <div className="mt-8 flex flex-col sm:flex-row gap-3 max-w-md mx-auto">
                <Input
                  type="email"
                  placeholder="Enter your email"
                  className="bg-primary-foreground/10 border-primary-foreground/20 text-primary-foreground placeholder:text-primary-foreground/50"
                />
                <Button variant="secondary">Subscribe</Button>
              </div>
              <p className="mt-4 text-xs text-primary-foreground/60">
                We respect your privacy. Unsubscribe at any time.
              </p>
            </div>
          </div>
        </section>
      </main>
      <SiteFooter />
    </div>
  )
}
