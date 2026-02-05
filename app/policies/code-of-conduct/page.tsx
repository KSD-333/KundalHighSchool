import { SiteHeader } from "@/components/layout/site-header"
import { SiteFooter } from "@/components/layout/site-footer"
import { PageHeader } from "@/components/layout/page-header"
import { Card, CardContent } from "@/components/ui/card"

export default function CodeOfConductPage() {
  return (
    <div className="min-h-screen flex flex-col bg-background">
      <SiteHeader />
      <main className="flex-1">
        <PageHeader
          title="Code of Conduct"
          description="Guidelines for maintaining a respectful and productive learning environment"
          breadcrumbs={[
            { label: "Policies", href: "/policies" },
            { label: "Code of Conduct", href: "/policies/code-of-conduct" },
          ]}
        />

        <section className="section-padding">
          <div className="container-wide max-w-4xl">
            <Card>
              <CardContent className="p-8 prose prose-slate dark:prose-invert max-w-none">
                <h2 className="font-serif">Purpose</h2>
                <p>
                  This Code of Conduct establishes the behavioral standards expected of all
                  students at Academic High & Jr. College, Kundal. It aims to create a
                  respectful, safe, and productive learning environment that fosters academic
                  excellence and personal growth.
                </p>

                <h2 className="font-serif">Academic Integrity</h2>
                <p>Students are expected to:</p>
                <ul>
                  <li>Complete all assignments, tests, and examinations honestly</li>
                  <li>Never engage in plagiarism, copying, or cheating</li>
                  <li>Properly cite all sources used in academic work</li>
                  <li>Not use unauthorized materials during examinations</li>
                  <li>Report academic dishonesty when observed</li>
                </ul>

                <h2 className="font-serif">Attendance & Punctuality</h2>
                <p>Students must:</p>
                <ul>
                  <li>Maintain minimum 75% attendance in all classes</li>
                  <li>Arrive on time for all classes and activities</li>
                  <li>Inform the institution in advance for planned absences</li>
                  <li>Provide medical certificates for health-related absences</li>
                  <li>Attend all compulsory events and examinations</li>
                </ul>

                <h2 className="font-serif">Dress Code</h2>
                <p>
                  Students are required to wear the prescribed uniform neatly and appropriately:
                </p>
                <ul>
                  <li>Complete uniform including ID card at all times on campus</li>
                  <li>Clean and well-maintained attire</li>
                  <li>Appropriate footwear (no slippers or sandals)</li>
                  <li>No excessive jewelry or accessories</li>
                  <li>Neat and tidy appearance</li>
                </ul>

                <h2 className="font-serif">Respect & Courtesy</h2>
                <p>All members of the college community are expected to:</p>
                <ul>
                  <li>Treat teachers, staff, and fellow students with respect</li>
                  <li>Use appropriate language at all times</li>
                  <li>Respect cultural, religious, and personal differences</li>
                  <li>Resolve conflicts peacefully and through proper channels</li>
                  <li>Maintain decorum in classrooms and campus premises</li>
                </ul>

                <h2 className="font-serif">Campus Conduct</h2>
                <p>On campus, students must:</p>
                <ul>
                  <li>Maintain cleanliness in classrooms and common areas</li>
                  <li>Not damage or misuse college property</li>
                  <li>Follow library and laboratory rules</li>
                  <li>Not bring prohibited items (weapons, tobacco, alcohol, drugs)</li>
                  <li>Use mobile phones only in designated areas during permitted times</li>
                  <li>Not engage in gambling or betting</li>
                </ul>

                <h2 className="font-serif">Digital Conduct</h2>
                <p>Students must:</p>
                <ul>
                  <li>Use college computers and internet responsibly</li>
                  <li>Not access inappropriate or illegal content</li>
                  <li>Respect others online and avoid cyberbullying</li>
                  <li>Not share confidential information</li>
                  <li>Follow social media guidelines when representing the college</li>
                </ul>

                <h2 className="font-serif">Prohibited Conduct</h2>
                <p>The following behaviors are strictly prohibited:</p>
                <ul>
                  <li>Ragging in any form</li>
                  <li>Bullying, harassment, or discrimination</li>
                  <li>Physical violence or threats</li>
                  <li>Possession or consumption of alcohol, tobacco, or drugs</li>
                  <li>Theft or vandalism</li>
                  <li>Forgery of documents or signatures</li>
                  <li>Unauthorized absence or leaving campus without permission</li>
                </ul>

                <h2 className="font-serif">Disciplinary Process</h2>
                <p>
                  Violations of the Code of Conduct are addressed through a fair disciplinary
                  process that includes:
                </p>
                <ul>
                  <li>Investigation of reported incidents</li>
                  <li>Opportunity for the student to present their case</li>
                  <li>Review by the Disciplinary Committee</li>
                  <li>Proportionate consequences based on severity</li>
                  <li>Appeal process for serious penalties</li>
                </ul>

                <h2 className="font-serif">Consequences</h2>
                <p>Depending on the nature and severity of the violation:</p>
                <ul>
                  <li>Verbal or written warning</li>
                  <li>Meeting with parents/guardians</li>
                  <li>Loss of privileges</li>
                  <li>Community service</li>
                  <li>Suspension from classes</li>
                  <li>Academic penalties</li>
                  <li>Expulsion in severe cases</li>
                </ul>

                <h2 className="font-serif">Student Rights</h2>
                <p>While following the Code of Conduct, students also have the right to:</p>
                <ul>
                  <li>A safe and supportive learning environment</li>
                  <li>Fair treatment regardless of background</li>
                  <li>Express opinions respectfully</li>
                  <li>Privacy of personal information</li>
                  <li>Due process in disciplinary matters</li>
                  <li>Access grievance redressal mechanisms</li>
                </ul>

                <h2 className="font-serif">Acknowledgment</h2>
                <p>
                  All students and parents/guardians are required to sign an acknowledgment
                  form confirming they have read, understood, and agree to abide by this
                  Code of Conduct.
                </p>
              </CardContent>
            </Card>
          </div>
        </section>
      </main>
      <SiteFooter />
    </div>
  )
}
