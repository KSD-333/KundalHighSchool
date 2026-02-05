import type { Metadata } from "next"
import { User, Target, Eye, Users } from "lucide-react"
import { SiteHeader } from "@/components/layout/site-header"
import { SiteFooter } from "@/components/layout/site-footer"
import { PageHeader } from "@/components/layout/page-header"
import { SectionHeader } from "@/components/ui/section-header"

export const metadata: Metadata = {
  title: "About Us",
  description:
    "Learn about Academic High & Jr. College, Kundal - our vision, mission, management, and commitment to educational excellence since 1985.",
}

const managementTeam = [
  {
    name: "Shri. Ramesh Patil",
    role: "Chairman",
    description:
      "A visionary leader with over 40 years of experience in education and community development.",
  },
  {
    name: "Smt. Sunanda Patil",
    role: "Vice Chairperson",
    description:
      "Dedicated to women's education and empowerment initiatives across the region.",
  },
  {
    name: "Shri. Vijay Deshmukh",
    role: "Secretary",
    description:
      "Oversees administrative operations and strategic planning for institutional growth.",
  },
  {
    name: "Shri. Prakash Jadhav",
    role: "Treasurer",
    description:
      "Ensures financial sustainability and transparent resource management.",
  },
]

export default function AboutPage() {
  return (
    <div className="flex min-h-screen flex-col">
      <SiteHeader />
      <main className="flex-1">
        <PageHeader
          title="About Us"
          description="Discover our rich heritage of academic excellence and our commitment to shaping the future leaders of tomorrow."
        />

        {/* Vision & Mission */}
        <section id="vision-mission" className="section-padding scroll-mt-20">
          <div className="container-wide">
            <div className="grid gap-8 md:grid-cols-2">
              <div className="rounded-xl border bg-card p-8">
                <div className="flex h-14 w-14 items-center justify-center rounded-lg bg-accent/10 text-accent">
                  <Eye className="h-7 w-7" />
                </div>
                <h2 className="mt-6 font-serif text-2xl font-bold">Our Vision</h2>
                <p className="mt-4 text-muted-foreground leading-relaxed">
                  To be a leading educational institution that nurtures young minds
                  with knowledge, values, and skills, empowering them to become
                  responsible citizens and future leaders who contribute positively
                  to society and the nation.
                </p>
              </div>
              <div className="rounded-xl border bg-card p-8">
                <div className="flex h-14 w-14 items-center justify-center rounded-lg bg-accent/10 text-accent">
                  <Target className="h-7 w-7" />
                </div>
                <h2 className="mt-6 font-serif text-2xl font-bold">Our Mission</h2>
                <p className="mt-4 text-muted-foreground leading-relaxed">
                  To provide quality education that combines academic excellence
                  with moral values, fostering an environment of innovation,
                  creativity, and holistic development. We are committed to
                  maintaining affordable education accessible to all sections of
                  society.
                </p>
              </div>
            </div>

            {/* Core Values */}
            <div className="mt-12">
              <h3 className="font-serif text-xl font-semibold text-center mb-8">
                Our Core Values
              </h3>
              <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
                {[
                  {
                    title: "Excellence",
                    description: "Striving for the highest standards in education",
                  },
                  {
                    title: "Integrity",
                    description: "Upholding ethical values and honest practices",
                  },
                  {
                    title: "Innovation",
                    description: "Embracing modern teaching methodologies",
                  },
                  {
                    title: "Inclusivity",
                    description: "Welcoming students from all backgrounds",
                  },
                ].map((value) => (
                  <div
                    key={value.title}
                    className="rounded-lg border bg-secondary/50 p-5 text-center"
                  >
                    <h4 className="font-semibold text-foreground">{value.title}</h4>
                    <p className="mt-2 text-sm text-muted-foreground">
                      {value.description}
                    </p>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </section>

        {/* Principal's Message */}
        <section
          id="principals-message"
          className="section-padding bg-secondary scroll-mt-20"
        >
          <div className="container-wide">
            <SectionHeader
              title="Principal's Message"
              description="A word from our academic leader"
            />
            <div className="mx-auto max-w-4xl">
              <div className="rounded-xl border bg-card p-8 md:p-10">
                <div className="flex flex-col items-center gap-8 md:flex-row md:items-start">
                  <div className="flex h-32 w-32 shrink-0 items-center justify-center rounded-full bg-secondary">
                    <User className="h-16 w-16 text-muted-foreground/50" />
                  </div>
                  <div>
                    <blockquote className="text-lg text-foreground leading-relaxed italic">
                      &ldquo;Education is not just about imparting knowledge; it is
                      about igniting the spark of curiosity and nurturing the
                      potential within every child. At Academic High & Jr. College,
                      we believe in creating an environment where students can
                      discover their strengths, overcome challenges, and emerge as
                      confident individuals ready to face the world.
                    </blockquote>
                    <blockquote className="mt-4 text-lg text-foreground leading-relaxed italic">
                      Our dedicated faculty, modern infrastructure, and value-based
                      education system work together to ensure that every student
                      receives personalized attention and guidance. I invite you to
                      be part of our academic family.&rdquo;
                    </blockquote>
                    <div className="mt-6 border-t pt-6">
                      <p className="font-serif text-xl font-bold text-foreground">
                        Dr. Anand Kulkarni
                      </p>
                      <p className="text-muted-foreground">
                        Principal, M.Sc., Ph.D., B.Ed.
                      </p>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Management */}
        <section id="management" className="section-padding scroll-mt-20">
          <div className="container-wide">
            <SectionHeader
              title="Our Management"
              description="Meet the visionary leaders guiding our institution"
            />
            <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
              {managementTeam.map((member) => (
                <div
                  key={member.name}
                  className="group rounded-xl border bg-card p-6 text-center transition-all hover:shadow-md hover:border-accent/50"
                >
                  <div className="mx-auto flex h-20 w-20 items-center justify-center rounded-full bg-secondary">
                    <Users className="h-10 w-10 text-muted-foreground/50" />
                  </div>
                  <h3 className="mt-4 font-serif text-lg font-semibold text-foreground">
                    {member.name}
                  </h3>
                  <p className="mt-1 text-sm font-medium text-accent">
                    {member.role}
                  </p>
                  <p className="mt-3 text-sm text-muted-foreground">
                    {member.description}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* History Timeline */}
        <section className="section-padding bg-secondary">
          <div className="container-wide">
            <SectionHeader
              title="Our Journey"
              description="Four decades of educational excellence"
            />
            <div className="mx-auto max-w-3xl">
              <div className="relative border-l-2 border-accent/30 pl-8">
                {[
                  {
                    year: "1985",
                    title: "Foundation",
                    description:
                      "Academic High School established with 50 students and a vision to provide quality education in Kundal.",
                  },
                  {
                    year: "1995",
                    title: "Junior College Inauguration",
                    description:
                      "Expanded to include Junior College with Science and Commerce streams.",
                  },
                  {
                    year: "2005",
                    title: "Infrastructure Development",
                    description:
                      "New building with modern science laboratories and computer center inaugurated.",
                  },
                  {
                    year: "2015",
                    title: "Arts Stream Added",
                    description:
                      "Introduction of Arts stream and smart classroom technology across all sections.",
                  },
                  {
                    year: "2024",
                    title: "Digital Transformation",
                    description:
                      "Complete digital infrastructure upgrade with online learning capabilities.",
                  },
                ].map((milestone, index) => (
                  <div key={milestone.year} className="relative mb-10 last:mb-0">
                    <div className="absolute -left-[41px] flex h-5 w-5 items-center justify-center rounded-full bg-accent">
                      <div className="h-2 w-2 rounded-full bg-accent-foreground" />
                    </div>
                    <div className="rounded-lg border bg-card p-5">
                      <span className="text-sm font-semibold text-accent">
                        {milestone.year}
                      </span>
                      <h3 className="mt-1 font-serif text-lg font-semibold text-foreground">
                        {milestone.title}
                      </h3>
                      <p className="mt-2 text-sm text-muted-foreground">
                        {milestone.description}
                      </p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </section>
      </main>
      <SiteFooter />
    </div>
  )
}
