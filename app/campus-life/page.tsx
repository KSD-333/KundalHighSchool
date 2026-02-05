import React from "react"
import Link from "next/link"
import { SiteHeader } from "@/components/layout/site-header"
import { SiteFooter } from "@/components/layout/site-footer"
import { PageHeader } from "@/components/layout/page-header"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { SectionHeader } from "@/components/ui/section-header"
import { EventCard } from "@/components/ui/event-card"
import {
  FlaskConical,
  BookOpen,
  Monitor,
  Bus,
  Laptop,
  Trophy,
  Users,
  Music,
  Palette,
  Mic,
  Heart,
  Camera,
  ArrowRight,
  Calendar,
  MapPin,
} from "lucide-react"
import { facilities, upcomingEvents } from "@/lib/data"

const clubs = [
  {
    name: "Science Club",
    description: "Explore the wonders of science through experiments and projects",
    icon: FlaskConical,
    members: 45,
  },
  {
    name: "Literary Club",
    description: "Express yourself through creative writing, debates, and discussions",
    icon: BookOpen,
    members: 38,
  },
  {
    name: "Art & Craft Club",
    description: "Unleash your creativity through various art forms",
    icon: Palette,
    members: 52,
  },
  {
    name: "Music & Dance Club",
    description: "Learn, practice, and perform various forms of music and dance",
    icon: Music,
    members: 60,
  },
  {
    name: "Drama Club",
    description: "Stage performances, skits, and theatrical productions",
    icon: Mic,
    members: 35,
  },
  {
    name: "Social Service Club",
    description: "Community outreach and social welfare activities",
    icon: Heart,
    members: 42,
  },
  {
    name: "Photography Club",
    description: "Capture moments and learn the art of photography",
    icon: Camera,
    members: 28,
  },
  {
    name: "Sports Committee",
    description: "Organize and participate in various sports activities",
    icon: Trophy,
    members: 55,
  },
]

const iconMap: Record<string, React.ComponentType<{ className?: string }>> = {
  FlaskConical,
  BookOpen,
  Monitor,
  Bus,
  Laptop,
  Trophy,
}

export default function CampusLifePage() {
  return (
    <div className="min-h-screen flex flex-col bg-background">
      <SiteHeader />
      <main className="flex-1">
        <PageHeader
          title="Campus Life"
          description="Experience a vibrant campus life that nurtures holistic development through academics, sports, arts, and extracurricular activities."
          breadcrumbs={[{ label: "Campus Life", href: "/campus-life" }]}
        />

        {/* Campus Overview */}
        <section className="section-padding">
          <div className="container-wide">
            <div className="grid lg:grid-cols-2 gap-12 items-center">
              <div>
                <h2 className="text-3xl md:text-4xl font-serif font-bold text-foreground">
                  A Campus That Inspires Excellence
                </h2>
                <p className="mt-4 text-muted-foreground leading-relaxed">
                  Our sprawling campus is designed to provide an optimal learning environment
                  that encourages curiosity, creativity, and collaboration. From modern
                  classrooms to state-of-the-art laboratories, every facility is crafted to
                  support the holistic development of our students.
                </p>
                <p className="mt-4 text-muted-foreground leading-relaxed">
                  Beyond academics, students engage in various co-curricular activities,
                  sports, and cultural events that help them discover their talents and
                  develop essential life skills.
                </p>
                <div className="mt-8 flex flex-wrap gap-4">
                  <Button asChild>
                    <Link href="/gallery">
                      View Gallery
                      <ArrowRight className="ml-2 h-4 w-4" />
                    </Link>
                  </Button>
                  <Button variant="outline" asChild>
                    <Link href="/admissions/enquiry">Schedule a Visit</Link>
                  </Button>
                </div>
              </div>
              <div className="grid grid-cols-2 gap-4">
                <div className="space-y-4">
                  <div className="aspect-[4/3] bg-primary/10 rounded-lg overflow-hidden">
                    <div className="w-full h-full flex items-center justify-center text-primary/40">
                      <Monitor className="h-12 w-12" />
                    </div>
                  </div>
                  <div className="aspect-square bg-accent/10 rounded-lg overflow-hidden">
                    <div className="w-full h-full flex items-center justify-center text-accent/40">
                      <Trophy className="h-12 w-12" />
                    </div>
                  </div>
                </div>
                <div className="space-y-4 pt-8">
                  <div className="aspect-square bg-secondary rounded-lg overflow-hidden">
                    <div className="w-full h-full flex items-center justify-center text-muted-foreground/40">
                      <FlaskConical className="h-12 w-12" />
                    </div>
                  </div>
                  <div className="aspect-[4/3] bg-primary/10 rounded-lg overflow-hidden">
                    <div className="w-full h-full flex items-center justify-center text-primary/40">
                      <BookOpen className="h-12 w-12" />
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Facilities */}
        <section className="section-padding bg-secondary/50">
          <div className="container-wide">
            <SectionHeader
              title="Campus Facilities"
              subtitle="Modern infrastructure for comprehensive learning"
            />
            <div className="mt-12 grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
              {facilities.map((facility) => {
                const Icon = iconMap[facility.icon] || Monitor
                return (
                  <Card key={facility.name} className="group hover:shadow-lg transition-shadow">
                    <CardContent className="p-6">
                      <div className="h-12 w-12 rounded-lg bg-accent/10 flex items-center justify-center mb-4 group-hover:bg-accent/20 transition-colors">
                        <Icon className="h-6 w-6 text-accent" />
                      </div>
                      <h3 className="font-semibold text-lg text-foreground">{facility.name}</h3>
                      <p className="mt-2 text-sm text-muted-foreground">{facility.description}</p>
                    </CardContent>
                  </Card>
                )
              })}
            </div>
          </div>
        </section>

        {/* Student Clubs */}
        <section className="section-padding">
          <div className="container-wide">
            <SectionHeader
              title="Student Clubs & Activities"
              subtitle="Discover your passion through our diverse range of clubs"
            />
            <div className="mt-12 grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
              {clubs.map((club) => {
                const Icon = club.icon
                return (
                  <Card key={club.name} className="group hover:border-accent/50 transition-colors">
                    <CardHeader className="pb-2">
                      <div className="h-10 w-10 rounded-full bg-primary flex items-center justify-center mb-2">
                        <Icon className="h-5 w-5 text-primary-foreground" />
                      </div>
                      <CardTitle className="text-base">{club.name}</CardTitle>
                    </CardHeader>
                    <CardContent>
                      <p className="text-sm text-muted-foreground mb-3">{club.description}</p>
                      <div className="flex items-center gap-1 text-xs text-accent">
                        <Users className="h-3 w-3" />
                        <span>{club.members} members</span>
                      </div>
                    </CardContent>
                  </Card>
                )
              })}
            </div>
          </div>
        </section>

        {/* Upcoming Events */}
        <section className="section-padding bg-primary text-primary-foreground">
          <div className="container-wide">
            <SectionHeader
              title="Upcoming Events"
              subtitle="Mark your calendar for these exciting events"
              className="text-primary-foreground [&_p]:text-primary-foreground/80"
            />
            <div className="mt-12 grid md:grid-cols-2 lg:grid-cols-3 gap-6">
              {upcomingEvents.slice(0, 3).map((event) => (
                <Card key={event.title} className="bg-primary-foreground/10 border-primary-foreground/20">
                  <CardContent className="p-6">
                    <div className="flex items-center gap-2 text-accent mb-3">
                      <Calendar className="h-4 w-4" />
                      <span className="text-sm font-medium">{event.date}</span>
                    </div>
                    <h3 className="text-lg font-semibold text-primary-foreground">{event.title}</h3>
                    <p className="mt-2 text-sm text-primary-foreground/70">{event.description}</p>
                    <div className="mt-4 flex items-center gap-2 text-xs text-primary-foreground/60">
                      <MapPin className="h-3 w-3" />
                      <span>{event.location}</span>
                    </div>
                  </CardContent>
                </Card>
              ))}
            </div>
            <div className="mt-8 text-center">
              <Button variant="secondary" asChild>
                <Link href="/notices">
                  View All Events
                  <ArrowRight className="ml-2 h-4 w-4" />
                </Link>
              </Button>
            </div>
          </div>
        </section>

        {/* Sports */}
        <section className="section-padding">
          <div className="container-wide">
            <div className="grid lg:grid-cols-2 gap-12 items-center">
              <div className="order-2 lg:order-1">
                <div className="grid grid-cols-3 gap-4">
                  {["Cricket", "Football", "Basketball", "Volleyball", "Athletics", "Chess"].map(
                    (sport) => (
                      <div
                        key={sport}
                        className="aspect-square bg-secondary rounded-lg flex items-center justify-center p-4 text-center"
                      >
                        <span className="text-sm font-medium text-foreground">{sport}</span>
                      </div>
                    )
                  )}
                </div>
              </div>
              <div className="order-1 lg:order-2">
                <div className="inline-flex items-center gap-2 px-3 py-1 bg-accent/10 text-accent rounded-full text-sm font-medium mb-4">
                  <Trophy className="h-4 w-4" />
                  Sports Excellence
                </div>
                <h2 className="text-3xl md:text-4xl font-serif font-bold text-foreground">
                  Building Champions On & Off the Field
                </h2>
                <p className="mt-4 text-muted-foreground leading-relaxed">
                  Our sports program is designed to promote physical fitness, teamwork, and
                  competitive spirit. With dedicated coaches and well-maintained facilities,
                  students get ample opportunities to excel in various sports.
                </p>
                <ul className="mt-6 space-y-3">
                  {[
                    "Professional coaching staff",
                    "Inter-school competitions",
                    "Annual sports day",
                    "Indoor and outdoor games",
                  ].map((item) => (
                    <li key={item} className="flex items-center gap-2 text-sm">
                      <div className="h-1.5 w-1.5 rounded-full bg-accent" />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </div>
        </section>

        {/* Cultural Activities */}
        <section className="section-padding bg-secondary/50">
          <div className="container-wide">
            <div className="grid lg:grid-cols-2 gap-12 items-center">
              <div>
                <div className="inline-flex items-center gap-2 px-3 py-1 bg-accent/10 text-accent rounded-full text-sm font-medium mb-4">
                  <Music className="h-4 w-4" />
                  Cultural Programs
                </div>
                <h2 className="text-3xl md:text-4xl font-serif font-bold text-foreground">
                  Celebrating Talent & Tradition
                </h2>
                <p className="mt-4 text-muted-foreground leading-relaxed">
                  Our cultural program nurtures artistic talents and celebrates our rich
                  heritage. Students participate in various cultural events throughout the
                  year, showcasing their skills in music, dance, drama, and art.
                </p>
                <div className="mt-8 grid grid-cols-2 gap-4">
                  {[
                    { event: "Annual Day", desc: "Grand cultural celebration" },
                    { event: "Talent Hunt", desc: "Discover hidden talents" },
                    { event: "Traditional Day", desc: "Celebrating diversity" },
                    { event: "Art Exhibition", desc: "Student artwork display" },
                  ].map((item) => (
                    <div key={item.event} className="p-4 bg-card rounded-lg border">
                      <p className="font-medium text-foreground">{item.event}</p>
                      <p className="text-sm text-muted-foreground">{item.desc}</p>
                    </div>
                  ))}
                </div>
              </div>
              <div className="relative">
                <div className="aspect-[4/3] bg-primary/10 rounded-lg overflow-hidden">
                  <div className="w-full h-full flex items-center justify-center">
                    <div className="text-center">
                      <Music className="h-16 w-16 text-primary/30 mx-auto mb-4" />
                      <p className="text-muted-foreground">Cultural Activities</p>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* CTA */}
        <section className="section-padding">
          <div className="container-wide">
            <Card className="bg-primary text-primary-foreground overflow-hidden">
              <CardContent className="p-8 md:p-12 text-center">
                <h2 className="text-2xl md:text-3xl font-serif font-bold">
                  Ready to Be Part of Our Community?
                </h2>
                <p className="mt-4 text-primary-foreground/80 max-w-2xl mx-auto">
                  Join Academic High & Jr. College, Kundal and experience a campus life that
                  goes beyond textbooks. Discover, learn, and grow with us.
                </p>
                <div className="mt-8 flex flex-col sm:flex-row gap-4 justify-center">
                  <Button variant="secondary" size="lg" asChild>
                    <Link href="/admissions/apply">Apply Now</Link>
                  </Button>
                  <Button
                    variant="outline"
                    size="lg"
                    className="border-primary-foreground/30 text-primary-foreground hover:bg-primary-foreground/10 bg-transparent"
                    asChild
                  >
                    <Link href="/contact">Contact Us</Link>
                  </Button>
                </div>
              </CardContent>
            </Card>
          </div>
        </section>
      </main>
      <SiteFooter />
    </div>
  )
}
