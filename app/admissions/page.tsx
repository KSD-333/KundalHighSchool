"use client"

import Link from "next/link"
import { SiteHeader } from "@/components/layout/site-header"
import { SiteFooter } from "@/components/layout/site-footer"
import { PageHeader } from "@/components/layout/page-header"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { Badge } from "@/components/ui/badge"
import { SectionHeader } from "@/components/ui/section-header"
import { Stepper } from "@/components/ui/stepper"
import {
  Calendar,
  FileText,
  GraduationCap,
  Users,
  Clock,
  CheckCircle,
  Download,
  Phone,
  Mail,
  ArrowRight,
} from "lucide-react"
import { admissionSteps, feeStructure, importantDates } from "@/lib/data"

export default function AdmissionsPage() {
  return (
    <div className="min-h-screen flex flex-col bg-background">
      <SiteHeader />
      <main className="flex-1">
        <PageHeader
          title="Admissions"
          description="Begin your journey with Academic High & Jr. College, Kundal. We welcome students who are eager to learn and grow."
          breadcrumbs={[{ label: "Admissions", href: "/admissions" }]}
        />

        {/* Admission Status Banner */}
        <section className="py-8 bg-accent/10 border-y border-accent/20">
          <div className="container-wide">
            <div className="flex flex-col md:flex-row items-center justify-between gap-4">
              <div className="flex items-center gap-3">
                <div className="h-3 w-3 rounded-full bg-success animate-pulse" />
                <span className="font-medium text-foreground">
                  Admissions Open for Academic Year 2026-27
                </span>
              </div>
              <div className="flex gap-3">
                <Button asChild>
                  <Link href="/admissions/apply">Apply Now</Link>
                </Button>
                <Button variant="outline" asChild>
                  <Link href="/admissions/enquiry">Enquiry</Link>
                </Button>
              </div>
            </div>
          </div>
        </section>

        {/* Programs Overview */}
        <section className="section-padding">
          <div className="container-wide">
            <SectionHeader
              title="Programs Offered"
              subtitle="Choose the right program for your academic journey"
            />
            <Tabs defaultValue="high-school" className="mt-12">
              <TabsList className="grid w-full max-w-md mx-auto grid-cols-2">
                <TabsTrigger value="high-school">High School</TabsTrigger>
                <TabsTrigger value="junior-college">Junior College</TabsTrigger>
              </TabsList>
              <TabsContent value="high-school" className="mt-8">
                <div className="grid md:grid-cols-2 gap-6">
                  <Card>
                    <CardHeader>
                      <CardTitle className="flex items-center gap-2">
                        <GraduationCap className="h-5 w-5 text-accent" />
                        Grade 6 to 10
                      </CardTitle>
                      <CardDescription>
                        Comprehensive secondary education with focus on foundational skills
                      </CardDescription>
                    </CardHeader>
                    <CardContent>
                      <ul className="space-y-2 text-sm text-muted-foreground">
                        <li className="flex items-center gap-2">
                          <CheckCircle className="h-4 w-4 text-success" />
                          State Board Curriculum
                        </li>
                        <li className="flex items-center gap-2">
                          <CheckCircle className="h-4 w-4 text-success" />
                          English & Marathi Medium
                        </li>
                        <li className="flex items-center gap-2">
                          <CheckCircle className="h-4 w-4 text-success" />
                          Co-curricular Activities
                        </li>
                        <li className="flex items-center gap-2">
                          <CheckCircle className="h-4 w-4 text-success" />
                          Sports & Physical Education
                        </li>
                      </ul>
                      <div className="mt-6 pt-4 border-t">
                        <p className="text-sm font-medium">Eligibility:</p>
                        <p className="text-sm text-muted-foreground">
                          Age-appropriate admission based on previous academic records
                        </p>
                      </div>
                    </CardContent>
                  </Card>
                  <Card className="bg-primary text-primary-foreground">
                    <CardHeader>
                      <Badge className="w-fit bg-accent text-accent-foreground">Most Popular</Badge>
                      <CardTitle className="flex items-center gap-2 mt-2">
                        <Users className="h-5 w-5" />
                        SSC Board
                      </CardTitle>
                      <CardDescription className="text-primary-foreground/80">
                        Maharashtra State Board of Secondary Education
                      </CardDescription>
                    </CardHeader>
                    <CardContent>
                      <ul className="space-y-2 text-sm text-primary-foreground/90">
                        <li className="flex items-center gap-2">
                          <CheckCircle className="h-4 w-4" />
                          Well-structured curriculum
                        </li>
                        <li className="flex items-center gap-2">
                          <CheckCircle className="h-4 w-4" />
                          Experienced faculty
                        </li>
                        <li className="flex items-center gap-2">
                          <CheckCircle className="h-4 w-4" />
                          Regular assessments
                        </li>
                        <li className="flex items-center gap-2">
                          <CheckCircle className="h-4 w-4" />
                          Career guidance
                        </li>
                      </ul>
                      <Button
                        variant="secondary"
                        className="w-full mt-6"
                        asChild
                      >
                        <Link href="/academics/high-school">Learn More</Link>
                      </Button>
                    </CardContent>
                  </Card>
                </div>
              </TabsContent>
              <TabsContent value="junior-college" className="mt-8">
                <div className="grid md:grid-cols-3 gap-6">
                  {[
                    {
                      stream: "Science",
                      subjects: ["Physics", "Chemistry", "Mathematics", "Biology"],
                      careers: "Engineering, Medicine, Research",
                    },
                    {
                      stream: "Commerce",
                      subjects: ["Accountancy", "Economics", "Business Studies", "Mathematics"],
                      careers: "CA, Business, Banking, Finance",
                    },
                    {
                      stream: "Arts",
                      subjects: ["History", "Geography", "Political Science", "Sociology"],
                      careers: "Civil Services, Law, Journalism",
                    },
                  ].map((program) => (
                    <Card key={program.stream}>
                      <CardHeader>
                        <CardTitle>{program.stream}</CardTitle>
                        <CardDescription>HSC Board (Grade 11-12)</CardDescription>
                      </CardHeader>
                      <CardContent>
                        <div className="space-y-4">
                          <div>
                            <p className="text-sm font-medium mb-2">Core Subjects:</p>
                            <div className="flex flex-wrap gap-1">
                              {program.subjects.map((subject) => (
                                <Badge key={subject} variant="secondary" className="text-xs">
                                  {subject}
                                </Badge>
                              ))}
                            </div>
                          </div>
                          <div>
                            <p className="text-sm font-medium mb-1">Career Paths:</p>
                            <p className="text-sm text-muted-foreground">{program.careers}</p>
                          </div>
                        </div>
                      </CardContent>
                    </Card>
                  ))}
                </div>
              </TabsContent>
            </Tabs>
          </div>
        </section>

        {/* Admission Process */}
        <section className="section-padding bg-secondary/50">
          <div className="container-wide">
            <SectionHeader
              title="Admission Process"
              subtitle="Simple and transparent steps to join our institution"
            />
            <div className="mt-12 max-w-4xl mx-auto">
              <Stepper steps={admissionSteps} currentStep={1} />
            </div>
            <div className="mt-12 text-center">
              <Button size="lg" asChild>
                <Link href="/admissions/apply">
                  Start Application
                  <ArrowRight className="ml-2 h-4 w-4" />
                </Link>
              </Button>
            </div>
          </div>
        </section>

        {/* Fee Structure */}
        <section className="section-padding">
          <div className="container-wide">
            <SectionHeader
              title="Fee Structure"
              subtitle="Transparent and affordable education for all"
            />
            <div className="mt-12 overflow-x-auto">
              <table className="w-full border-collapse">
                <thead>
                  <tr className="bg-primary text-primary-foreground">
                    <th className="p-4 text-left font-semibold">Class / Stream</th>
                    <th className="p-4 text-left font-semibold">Tuition Fee</th>
                    <th className="p-4 text-left font-semibold">Annual Charges</th>
                    <th className="p-4 text-left font-semibold">Total (Annual)</th>
                  </tr>
                </thead>
                <tbody>
                  {feeStructure.map((fee, index) => (
                    <tr
                      key={fee.class}
                      className={index % 2 === 0 ? "bg-card" : "bg-secondary/30"}
                    >
                      <td className="p-4 font-medium">{fee.class}</td>
                      <td className="p-4 text-muted-foreground">Rs. {fee.tuitionFee}</td>
                      <td className="p-4 text-muted-foreground">Rs. {fee.annualCharges}</td>
                      <td className="p-4 font-semibold text-accent">Rs. {fee.total}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
            <div className="mt-8 p-4 bg-info/10 border border-info/20 rounded-lg">
              <p className="text-sm text-muted-foreground">
                <strong>Note:</strong> Fee concessions available for meritorious students and
                economically weaker sections. Contact the admission office for details on
                scholarships and payment plans.
              </p>
            </div>
          </div>
        </section>

        {/* Important Dates */}
        <section className="section-padding bg-primary text-primary-foreground">
          <div className="container-wide">
            <SectionHeader
              title="Important Dates"
              subtitle="Mark your calendar for these key admission dates"
              className="text-primary-foreground [&_p]:text-primary-foreground/80"
            />
            <div className="mt-12 grid md:grid-cols-2 lg:grid-cols-4 gap-6">
              {importantDates.slice(0, 4).map((item) => (
                <Card key={item.event} className="bg-primary-foreground/10 border-primary-foreground/20">
                  <CardContent className="p-6">
                    <Calendar className="h-8 w-8 text-accent mb-4" />
                    <p className="text-lg font-semibold text-primary-foreground">{item.date}</p>
                    <p className="text-primary-foreground/80 mt-1">{item.event}</p>
                  </CardContent>
                </Card>
              ))}
            </div>
          </div>
        </section>

        {/* Required Documents */}
        <section className="section-padding">
          <div className="container-wide">
            <SectionHeader
              title="Required Documents"
              subtitle="Please keep these documents ready for the admission process"
            />
            <div className="mt-12 grid md:grid-cols-2 gap-8">
              <Card>
                <CardHeader>
                  <CardTitle className="flex items-center gap-2">
                    <FileText className="h-5 w-5 text-accent" />
                    For High School (Grade 6-10)
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <ul className="space-y-3">
                    {[
                      "Birth Certificate (Original + Copy)",
                      "Previous School Leaving Certificate",
                      "Mark sheets of last 2 years",
                      "Aadhar Card (Student & Parent)",
                      "Caste Certificate (if applicable)",
                      "4 Passport-size Photographs",
                      "Transfer Certificate",
                    ].map((doc) => (
                      <li key={doc} className="flex items-start gap-2 text-sm">
                        <CheckCircle className="h-4 w-4 text-success mt-0.5 shrink-0" />
                        <span>{doc}</span>
                      </li>
                    ))}
                  </ul>
                </CardContent>
              </Card>
              <Card>
                <CardHeader>
                  <CardTitle className="flex items-center gap-2">
                    <FileText className="h-5 w-5 text-accent" />
                    For Junior College (Grade 11-12)
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <ul className="space-y-3">
                    {[
                      "SSC Mark sheet (Original + Copy)",
                      "School Leaving Certificate",
                      "Aadhar Card (Student & Parent)",
                      "Caste Certificate (if applicable)",
                      "Income Certificate (for scholarships)",
                      "4 Passport-size Photographs",
                      "Migration Certificate (if from other board)",
                    ].map((doc) => (
                      <li key={doc} className="flex items-start gap-2 text-sm">
                        <CheckCircle className="h-4 w-4 text-success mt-0.5 shrink-0" />
                        <span>{doc}</span>
                      </li>
                    ))}
                  </ul>
                </CardContent>
              </Card>
            </div>
            <div className="mt-8 text-center">
              <Button variant="outline" asChild>
                <Link href="/academics/downloads">
                  <Download className="mr-2 h-4 w-4" />
                  Download Application Form
                </Link>
              </Button>
            </div>
          </div>
        </section>

        {/* Contact Admission Office */}
        <section className="section-padding bg-secondary/50">
          <div className="container-wide">
            <div className="max-w-2xl mx-auto text-center">
              <h2 className="text-3xl font-serif font-bold text-foreground">
                Have Questions?
              </h2>
              <p className="mt-4 text-muted-foreground">
                Our admission office is here to help you with any queries about the admission
                process, eligibility, or fee structure.
              </p>
              <div className="mt-8 flex flex-col sm:flex-row gap-4 justify-center">
                <div className="flex items-center justify-center gap-2 text-foreground">
                  <Phone className="h-5 w-5 text-accent" />
                  <span>+91 98765 43210</span>
                </div>
                <div className="flex items-center justify-center gap-2 text-foreground">
                  <Mail className="h-5 w-5 text-accent" />
                  <span>admissions@academickundal.edu.in</span>
                </div>
              </div>
              <div className="mt-4 flex items-center justify-center gap-2 text-muted-foreground">
                <Clock className="h-4 w-4" />
                <span className="text-sm">Office Hours: Mon-Sat, 9:00 AM - 5:00 PM</span>
              </div>
            </div>
          </div>
        </section>
      </main>
      <SiteFooter />
    </div>
  )
}
