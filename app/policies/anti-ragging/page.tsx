import Link from "next/link"
import { SiteHeader } from "@/components/layout/site-header"
import { SiteFooter } from "@/components/layout/site-footer"
import { PageHeader } from "@/components/layout/page-header"
import { Card, CardContent } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { AlertTriangle, Phone, Mail } from "lucide-react"

export default function AntiRaggingPolicyPage() {
  return (
    <div className="min-h-screen flex flex-col bg-background">
      <SiteHeader />
      <main className="flex-1">
        <PageHeader
          title="Anti-Ragging Policy"
          description="Zero tolerance for ragging - creating a safe campus for all"
          breadcrumbs={[
            { label: "Policies", href: "/policies" },
            { label: "Anti-Ragging Policy", href: "/policies/anti-ragging" },
          ]}
        />

        {/* Emergency Helpline */}
        <section className="py-6 bg-destructive/10 border-y border-destructive/20">
          <div className="container-wide">
            <div className="flex flex-col md:flex-row items-center justify-between gap-4">
              <div className="flex items-center gap-3">
                <AlertTriangle className="h-6 w-6 text-destructive" />
                <span className="font-semibold text-foreground">
                  Anti-Ragging Helpline (24/7)
                </span>
              </div>
              <div className="flex flex-wrap gap-4">
                <a
                  href="tel:1800-180-5522"
                  className="flex items-center gap-2 text-foreground hover:text-destructive transition-colors"
                >
                  <Phone className="h-4 w-4" />
                  <span>1800-180-5522 (Toll Free)</span>
                </a>
                <a
                  href="mailto:antiragging@academickundal.edu.in"
                  className="flex items-center gap-2 text-foreground hover:text-destructive transition-colors"
                >
                  <Mail className="h-4 w-4" />
                  <span>antiragging@academickundal.edu.in</span>
                </a>
              </div>
            </div>
          </div>
        </section>

        <section className="section-padding">
          <div className="container-wide max-w-4xl">
            <Card>
              <CardContent className="p-8 prose prose-slate dark:prose-invert max-w-none">
                <div className="bg-destructive/10 border border-destructive/20 rounded-lg p-4 mb-8 not-prose">
                  <h3 className="font-semibold text-destructive flex items-center gap-2">
                    <AlertTriangle className="h-5 w-5" />
                    Zero Tolerance Policy
                  </h3>
                  <p className="text-sm text-foreground mt-2">
                    Academic High & Jr. College, Kundal maintains a strict zero-tolerance
                    policy towards ragging in any form. Any student found guilty of ragging
                    will face immediate disciplinary action including expulsion.
                  </p>
                </div>

                <h2 className="font-serif">What is Ragging?</h2>
                <p>
                  Ragging is defined as any act that causes or is likely to cause physical or
                  psychological harm or raise apprehension or fear in a student. This includes,
                  but is not limited to:
                </p>
                <ul>
                  <li>Physical assault or threat of violence</li>
                  <li>Verbal abuse, teasing, or taunting</li>
                  <li>Forcing to perform any act against one&apos;s will</li>
                  <li>Any act that affects the mental health or self-confidence</li>
                  <li>Forcing to spend money or perform menial tasks</li>
                  <li>Any act of sexual nature or harassment</li>
                  <li>Cyberbullying through social media or messaging</li>
                </ul>

                <h2 className="font-serif">Legal Framework</h2>
                <p>
                  This policy is in accordance with the UGC Regulations on Curbing the Menace
                  of Ragging in Higher Educational Institutions, 2009, and the Maharashtra
                  Prohibition of Ragging Act, 1999. Ragging is a punishable offense under:
                </p>
                <ul>
                  <li>Indian Penal Code (IPC) Sections 339, 340, 341, 342, 506</li>
                  <li>Maharashtra Prohibition of Ragging Act, 1999</li>
                  <li>UGC Regulations, 2009</li>
                </ul>

                <h2 className="font-serif">Penalties for Ragging</h2>
                <p>Students found guilty of ragging may face one or more of the following:</p>
                <ul>
                  <li>Suspension from attending classes</li>
                  <li>Withholding/withdrawing scholarship or fellowship</li>
                  <li>Debarring from appearing in examinations</li>
                  <li>Withholding results</li>
                  <li>Suspension from hostel</li>
                  <li>Cancellation of admission</li>
                  <li>Rustication for 1-4 semesters</li>
                  <li>Expulsion from institution and debarring from any other institution</li>
                  <li>FIR with police for criminal proceedings</li>
                </ul>

                <h2 className="font-serif">Anti-Ragging Committee</h2>
                <p>
                  The institution has constituted an Anti-Ragging Committee comprising:
                </p>
                <ul>
                  <li>Principal (Chairperson)</li>
                  <li>Senior Faculty Members</li>
                  <li>Student Representatives</li>
                  <li>Parents&apos; Representatives</li>
                  <li>Local Police Representative</li>
                  <li>NGO Representative</li>
                </ul>

                <h2 className="font-serif">How to Report Ragging</h2>
                <p>If you witness or experience ragging, you can report through:</p>
                <ul>
                  <li>National Anti-Ragging Helpline: 1800-180-5522</li>
                  <li>Email: antiragging@academickundal.edu.in</li>
                  <li>In person: Principal&apos;s Office or Anti-Ragging Cell</li>
                  <li>Written complaint to Anti-Ragging Committee</li>
                  <li>Anonymous complaint box placed in campus</li>
                </ul>

                <h2 className="font-serif">Preventive Measures</h2>
                <p>The institution takes the following preventive measures:</p>
                <ul>
                  <li>Mandatory anti-ragging undertaking from students and parents</li>
                  <li>Orientation programs for new students</li>
                  <li>Regular monitoring of campus and hostel</li>
                  <li>CCTV surveillance in common areas</li>
                  <li>Awareness campaigns and workshops</li>
                  <li>Mentorship programs pairing seniors with juniors</li>
                </ul>

                <h2 className="font-serif">Support for Victims</h2>
                <p>
                  Victims of ragging are provided with:
                </p>
                <ul>
                  <li>Immediate protection and support</li>
                  <li>Counseling services</li>
                  <li>Medical assistance if required</li>
                  <li>Academic support to make up for lost time</li>
                  <li>Complete confidentiality</li>
                </ul>

                <div className="not-prose mt-8 p-6 bg-secondary/50 rounded-lg">
                  <h3 className="font-semibold text-foreground mb-4">Report an Incident</h3>
                  <p className="text-sm text-muted-foreground mb-4">
                    Your safety is our priority. All complaints are treated with utmost
                    confidentiality and seriousness.
                  </p>
                  <div className="flex flex-wrap gap-3">
                    <Button asChild>
                      <Link href="/contact">File a Complaint</Link>
                    </Button>
                    <Button variant="outline" asChild>
                      <a href="tel:1800-180-5522">Call Helpline</a>
                    </Button>
                  </div>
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
