import Link from "next/link"
import {
  ArrowRight,
  Download,
  CalendarDays,
  GraduationCap,
  BookOpen,
  ChevronRight,
} from "lucide-react"
import { SiteHeader } from "@/components/layout/site-header"
import { SiteFooter } from "@/components/layout/site-footer"
import { Button } from "@/components/ui/button"
import { StatCard } from "@/components/ui/stat-card"
import { SectionHeader } from "@/components/ui/section-header"
import { FacilityCard } from "@/components/ui/facility-card"
import { EventCard } from "@/components/ui/event-card"
import { TestimonialCard } from "@/components/ui/testimonial-card"
import { NoticeCard } from "@/components/notices/notice-card"
import { Stepper } from "@/components/ui/stepper"
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import {
  siteConfig,
  quickStats,
  notices,
  events,
  facilities,
  testimonials,
  admissionSteps,
  faqs,
  achievements,
} from "@/lib/data"

export default function HomePage() {
  return (
    <div className="flex min-h-screen flex-col">
      <SiteHeader />
      <main className="flex-1">
        {/* Hero Section */}
        <section className="relative overflow-hidden bg-primary text-primary-foreground">
          <div className="absolute inset-0 bg-[radial-gradient(circle_at_30%_30%,rgba(255,255,255,0.05),transparent_50%)]" />
          <div className="container-wide relative py-20 md:py-28 lg:py-36">
            <div className="max-w-3xl">
              <p className="text-sm font-medium uppercase tracking-wider text-accent">
                {siteConfig.tagline}
              </p>
              <h1 className="mt-4 font-serif text-4xl font-bold leading-tight md:text-5xl lg:text-6xl text-balance">
                Shaping Futures in Kundal
              </h1>
              <p className="mt-6 text-lg text-primary-foreground/80 md:text-xl text-pretty max-w-2xl">
                A premier educational institution committed to academic excellence,
                character building, and holistic development. Nurturing minds from
                Grade VI to XII.
              </p>
              <div className="mt-8 flex flex-wrap gap-4">
                <Button
                  asChild
                  size="lg"
                  className="bg-accent text-accent-foreground hover:bg-accent/90"
                >
                  <Link href="/admissions/apply">
                    Apply Now
                    <ArrowRight className="ml-2 h-4 w-4" />
                  </Link>
                </Button>
                <Button
                  asChild
                  size="lg"
                  variant="outline"
                  className="border-primary-foreground/30 text-primary-foreground hover:bg-primary-foreground/10 bg-transparent"
                >
                  <a href="/prospectus.pdf">
                    <Download className="mr-2 h-4 w-4" />
                    Download Prospectus
                  </a>
                </Button>
                <Button
                  asChild
                  size="lg"
                  variant="ghost"
                  className="text-primary-foreground hover:bg-primary-foreground/10"
                >
                  <Link href="/contact">
                    <CalendarDays className="mr-2 h-4 w-4" />
                    Schedule a Visit
                  </Link>
                </Button>
              </div>
            </div>
          </div>
          <div className="absolute bottom-0 right-0 hidden h-full w-1/3 bg-accent/5 lg:block" />
        </section>

        {/* Quick Stats */}
        <section className="relative -mt-8 z-10">
          <div className="container-wide">
            <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
              {quickStats.map((stat) => (
                <StatCard
                  key={stat.label}
                  label={stat.label}
                  value={stat.value}
                  suffix={stat.suffix}
                  className="shadow-lg"
                />
              ))}
            </div>
          </div>
        </section>

        {/* Notice Board */}
        <section className="section-padding">
          <div className="container-wide">
            <div className="flex flex-col items-start justify-between gap-4 sm:flex-row sm:items-center mb-10">
              <SectionHeader
                title="Notice Board"
                description="Stay updated with the latest announcements and important information"
                align="left"
                className="mb-0"
              />
              <Button asChild variant="outline" className="shrink-0 bg-transparent">
                <Link href="/notices">
                  View All Notices
                  <ChevronRight className="ml-1 h-4 w-4" />
                </Link>
              </Button>
            </div>
            <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
              {notices.slice(0, 3).map((notice) => (
                <NoticeCard
                  key={notice.id}
                  title={notice.title}
                  excerpt={notice.excerpt}
                  date={notice.date}
                  category={notice.category}
                  slug={notice.slug}
                />
              ))}
            </div>
          </div>
        </section>

        {/* Academics Overview */}
        <section className="section-padding bg-secondary">
          <div className="container-wide">
            <SectionHeader
              title="Our Academic Programs"
              description="Comprehensive education designed to nurture intellectual curiosity and academic excellence"
            />
            <Tabs defaultValue="high-school" className="w-full">
              <TabsList className="mx-auto mb-8 grid w-full max-w-md grid-cols-2">
                <TabsTrigger value="high-school" className="gap-2">
                  <BookOpen className="h-4 w-4" />
                  High School
                </TabsTrigger>
                <TabsTrigger value="junior-college" className="gap-2">
                  <GraduationCap className="h-4 w-4" />
                  Junior College
                </TabsTrigger>
              </TabsList>
              <TabsContent value="high-school">
                <div className="rounded-xl border bg-card p-6 md:p-8">
                  <div className="grid gap-8 md:grid-cols-2">
                    <div>
                      <h3 className="font-serif text-2xl font-bold">
                        High School (Grades VI - X)
                      </h3>
                      <p className="mt-4 text-muted-foreground leading-relaxed">
                        Our High School program follows the Maharashtra State Board
                        curriculum, providing a strong foundation in core subjects
                        while encouraging critical thinking and creativity.
                      </p>
                      <ul className="mt-6 space-y-3">
                        {[
                          "MSBSHSE affiliated curriculum",
                          "Focus on conceptual understanding",
                          "Regular assessments and feedback",
                          "Co-curricular activities integration",
                          "Personalized attention with 25:1 ratio",
                        ].map((item) => (
                          <li key={item} className="flex items-start gap-2">
                            <ChevronRight className="mt-0.5 h-5 w-5 shrink-0 text-accent" />
                            <span>{item}</span>
                          </li>
                        ))}
                      </ul>
                      <Button asChild className="mt-6">
                        <Link href="/academics/high-school">
                          Learn More
                          <ArrowRight className="ml-2 h-4 w-4" />
                        </Link>
                      </Button>
                    </div>
                    <div className="relative aspect-[4/3] overflow-hidden rounded-lg bg-muted">
                      <div className="absolute inset-0 flex items-center justify-center text-muted-foreground">
                        <BookOpen className="h-16 w-16 opacity-20" />
                      </div>
                    </div>
                  </div>
                </div>
              </TabsContent>
              <TabsContent value="junior-college">
                <div className="rounded-xl border bg-card p-6 md:p-8">
                  <h3 className="font-serif text-2xl font-bold">
                    Junior College (Classes XI - XII)
                  </h3>
                  <p className="mt-4 text-muted-foreground leading-relaxed max-w-2xl">
                    Prepare for higher education and competitive examinations with
                    our comprehensive Junior College programs. Choose from Science,
                    Commerce, or Arts streams.
                  </p>
                  <Tabs defaultValue="science" className="mt-8">
                    <TabsList>
                      <TabsTrigger value="science">Science</TabsTrigger>
                      <TabsTrigger value="commerce">Commerce</TabsTrigger>
                      <TabsTrigger value="arts">Arts</TabsTrigger>
                    </TabsList>
                    <TabsContent value="science" className="mt-6">
                      <div className="grid gap-6 md:grid-cols-2">
                        <div>
                          <h4 className="font-semibold text-lg">
                            Science Stream
                          </h4>
                          <p className="mt-2 text-sm text-muted-foreground">
                            Physics, Chemistry, Mathematics/Biology, English, and
                            optional subjects. Ideal for engineering, medical, and
                            pure science aspirants.
                          </p>
                          <ul className="mt-4 space-y-2 text-sm">
                            <li className="flex items-center gap-2">
                              <ChevronRight className="h-4 w-4 text-accent" />
                              JEE/NEET preparation support
                            </li>
                            <li className="flex items-center gap-2">
                              <ChevronRight className="h-4 w-4 text-accent" />
                              Modern laboratory facilities
                            </li>
                            <li className="flex items-center gap-2">
                              <ChevronRight className="h-4 w-4 text-accent" />
                              Expert faculty with industry experience
                            </li>
                          </ul>
                        </div>
                        <div className="relative aspect-video overflow-hidden rounded-lg bg-muted">
                          <div className="absolute inset-0 flex items-center justify-center text-muted-foreground">
                            <GraduationCap className="h-12 w-12 opacity-20" />
                          </div>
                        </div>
                      </div>
                    </TabsContent>
                    <TabsContent value="commerce" className="mt-6">
                      <div className="grid gap-6 md:grid-cols-2">
                        <div>
                          <h4 className="font-semibold text-lg">
                            Commerce Stream
                          </h4>
                          <p className="mt-2 text-sm text-muted-foreground">
                            Accountancy, Business Studies, Economics, English, and
                            Computer Science/IT options. Perfect for CA, CS, and
                            business management aspirants.
                          </p>
                          <ul className="mt-4 space-y-2 text-sm">
                            <li className="flex items-center gap-2">
                              <ChevronRight className="h-4 w-4 text-accent" />
                              CA/CS foundation preparation
                            </li>
                            <li className="flex items-center gap-2">
                              <ChevronRight className="h-4 w-4 text-accent" />
                              Practical accounting training
                            </li>
                            <li className="flex items-center gap-2">
                              <ChevronRight className="h-4 w-4 text-accent" />
                              Industry visits and guest lectures
                            </li>
                          </ul>
                        </div>
                        <div className="relative aspect-video overflow-hidden rounded-lg bg-muted">
                          <div className="absolute inset-0 flex items-center justify-center text-muted-foreground">
                            <GraduationCap className="h-12 w-12 opacity-20" />
                          </div>
                        </div>
                      </div>
                    </TabsContent>
                    <TabsContent value="arts" className="mt-6">
                      <div className="grid gap-6 md:grid-cols-2">
                        <div>
                          <h4 className="font-semibold text-lg">Arts Stream</h4>
                          <p className="mt-2 text-sm text-muted-foreground">
                            History, Geography, Political Science, Psychology,
                            Languages, and more. Ideal for civil services, law,
                            journalism, and humanities aspirants.
                          </p>
                          <ul className="mt-4 space-y-2 text-sm">
                            <li className="flex items-center gap-2">
                              <ChevronRight className="h-4 w-4 text-accent" />
                              UPSC foundation guidance
                            </li>
                            <li className="flex items-center gap-2">
                              <ChevronRight className="h-4 w-4 text-accent" />
                              Debate and communication skills
                            </li>
                            <li className="flex items-center gap-2">
                              <ChevronRight className="h-4 w-4 text-accent" />
                              Creative writing workshops
                            </li>
                          </ul>
                        </div>
                        <div className="relative aspect-video overflow-hidden rounded-lg bg-muted">
                          <div className="absolute inset-0 flex items-center justify-center text-muted-foreground">
                            <GraduationCap className="h-12 w-12 opacity-20" />
                          </div>
                        </div>
                      </div>
                    </TabsContent>
                  </Tabs>
                  <Button asChild className="mt-8">
                    <Link href="/academics/junior-college">
                      Explore All Streams
                      <ArrowRight className="ml-2 h-4 w-4" />
                    </Link>
                  </Button>
                </div>
              </TabsContent>
            </Tabs>
          </div>
        </section>

        {/* Admission Timeline */}
        <section className="section-padding">
          <div className="container-wide">
            <SectionHeader
              title="Admission Process"
              description="A simple, transparent admission process to welcome you to our academic family"
            />
            <div className="mx-auto max-w-4xl">
              <Stepper steps={admissionSteps} currentStep={1} />
            </div>
            <div className="mt-12 text-center">
              <Button asChild size="lg">
                <Link href="/admissions/apply">
                  Start Your Application
                  <ArrowRight className="ml-2 h-4 w-4" />
                </Link>
              </Button>
            </div>
          </div>
        </section>

        {/* Facilities */}
        <section className="section-padding bg-secondary">
          <div className="container-wide">
            <SectionHeader
              title="World-Class Facilities"
              description="Modern infrastructure designed to provide the best learning environment"
            />
            <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
              {facilities.map((facility) => (
                <FacilityCard
                  key={facility.title}
                  title={facility.title}
                  description={facility.description}
                  icon={facility.icon}
                />
              ))}
            </div>
          </div>
        </section>

        {/* Achievements */}
        <section className="section-padding">
          <div className="container-wide">
            <SectionHeader
              title="Our Achievements"
              description="Celebrating excellence in academics, sports, and co-curricular activities"
            />
            <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-4">
              {achievements.map((achievement, index) => (
                <div
                  key={`${achievement.year}-${index}`}
                  className="group rounded-lg border bg-card p-6 transition-all hover:shadow-md hover:border-accent/50"
                >
                  <div className="flex items-center gap-2 text-sm text-muted-foreground">
                    <span className="font-semibold text-accent">
                      {achievement.year}
                    </span>
                    <span className="rounded-full bg-secondary px-2 py-0.5 text-xs">
                      {achievement.category}
                    </span>
                  </div>
                  <h3 className="mt-3 font-serif text-lg font-semibold text-foreground">
                    {achievement.title}
                  </h3>
                  <p className="mt-2 text-sm text-muted-foreground">
                    {achievement.description}
                  </p>
                </div>
              ))}
            </div>
            <div className="mt-8 text-center">
              <Button asChild variant="outline">
                <Link href="/achievements">
                  View All Achievements
                  <ChevronRight className="ml-1 h-4 w-4" />
                </Link>
              </Button>
            </div>
          </div>
        </section>

        {/* Events Preview */}
        <section className="section-padding bg-secondary">
          <div className="container-wide">
            <div className="flex flex-col items-start justify-between gap-4 sm:flex-row sm:items-center mb-10">
              <SectionHeader
                title="Upcoming Events"
                description="Mark your calendars for these exciting events"
                align="left"
                className="mb-0"
              />
              <Button asChild variant="outline" className="shrink-0 bg-transparent">
                <Link href="/campus-life#events">
                  All Events
                  <ChevronRight className="ml-1 h-4 w-4" />
                </Link>
              </Button>
            </div>
            <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
              {events.map((event) => (
                <EventCard
                  key={event.id}
                  title={event.title}
                  date={event.date}
                  time={event.time}
                  location={event.location}
                  description={event.description}
                />
              ))}
            </div>
          </div>
        </section>

        {/* Testimonials */}
        <section className="section-padding">
          <div className="container-wide">
            <SectionHeader
              title="What People Say"
              description="Hear from our students, parents, and alumni"
            />
            <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
              {testimonials.map((testimonial) => (
                <TestimonialCard
                  key={testimonial.id}
                  name={testimonial.name}
                  role={testimonial.role}
                  content={testimonial.content}
                  avatar={testimonial.avatar}
                />
              ))}
            </div>
          </div>
        </section>

        {/* FAQ */}
        <section className="section-padding bg-secondary">
          <div className="container-wide">
            <SectionHeader
              title="Frequently Asked Questions"
              description="Find answers to common questions about our institution"
            />
            <div className="mx-auto max-w-3xl">
              <Accordion type="single" collapsible className="w-full">
                {faqs.map((faq, index) => (
                  <AccordionItem key={index} value={`item-${index}`}>
                    <AccordionTrigger className="text-left font-semibold">
                      {faq.question}
                    </AccordionTrigger>
                    <AccordionContent className="text-muted-foreground">
                      {faq.answer}
                    </AccordionContent>
                  </AccordionItem>
                ))}
              </Accordion>
            </div>
          </div>
        </section>

        {/* Contact Strip */}
        <section className="bg-primary text-primary-foreground">
          <div className="container-wide py-12 md:py-16">
            <div className="flex flex-col items-center justify-between gap-6 md:flex-row">
              <div>
                <h2 className="font-serif text-2xl font-bold md:text-3xl">
                  Ready to Begin Your Journey?
                </h2>
                <p className="mt-2 text-primary-foreground/80">
                  Get in touch with us for admissions and enquiries.
                </p>
              </div>
              <div className="flex flex-wrap gap-4">
                <Button
                  asChild
                  size="lg"
                  className="bg-accent text-accent-foreground hover:bg-accent/90"
                >
                  <Link href="/admissions/apply">Apply Now</Link>
                </Button>
                <Button
                  asChild
                  size="lg"
                  variant="outline"
                  className="border-primary-foreground/30 text-primary-foreground hover:bg-primary-foreground/10 bg-transparent"
                >
                  <Link href="/contact">Contact Us</Link>
                </Button>
              </div>
            </div>
          </div>
        </section>

        {/* Map Section */}
        <section className="h-64 w-full bg-muted md:h-80">
          <div className="flex h-full w-full items-center justify-center text-muted-foreground">
            <div className="text-center">
              <p className="text-sm">Map Placeholder</p>
              <p className="mt-1 text-xs">{siteConfig.address}</p>
            </div>
          </div>
        </section>
      </main>
      <SiteFooter />
    </div>
  )
}
