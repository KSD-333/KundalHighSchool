import { SiteHeader } from "@/components/layout/site-header"
import { SiteFooter } from "@/components/layout/site-footer"
import { PageHeader } from "@/components/layout/page-header"
import { Card, CardContent } from "@/components/ui/card"

export default function PrivacyPolicyPage() {
  return (
    <div className="min-h-screen flex flex-col bg-background">
      <SiteHeader />
      <main className="flex-1">
        <PageHeader
          title="Privacy Policy"
          description="Last updated: January 2026"
          breadcrumbs={[
            { label: "Policies", href: "/policies" },
            { label: "Privacy Policy", href: "/policies/privacy" },
          ]}
        />

        <section className="section-padding">
          <div className="container-wide max-w-4xl">
            <Card>
              <CardContent className="p-8 prose prose-slate dark:prose-invert max-w-none">
                <h2 className="font-serif">Introduction</h2>
                <p>
                  Academic High & Jr. College, Kundal (&quot;we,&quot; &quot;our,&quot; or &quot;us&quot;) is committed to
                  protecting the privacy of our students, parents, staff, and website visitors.
                  This Privacy Policy explains how we collect, use, disclose, and safeguard your
                  information when you visit our website or use our services.
                </p>

                <h2 className="font-serif">Information We Collect</h2>
                <h3>Personal Information</h3>
                <p>We may collect personal information that you voluntarily provide, including:</p>
                <ul>
                  <li>Name, email address, and phone number</li>
                  <li>Student and parent/guardian details for admission purposes</li>
                  <li>Academic records and documents</li>
                  <li>Payment information for fee transactions</li>
                  <li>Photographs and identification documents</li>
                </ul>

                <h3>Automatically Collected Information</h3>
                <p>
                  When you visit our website, we may automatically collect certain information,
                  including:
                </p>
                <ul>
                  <li>IP address and browser type</li>
                  <li>Device information and operating system</li>
                  <li>Pages visited and time spent on our website</li>
                  <li>Referring website addresses</li>
                </ul>

                <h2 className="font-serif">How We Use Your Information</h2>
                <p>We use the collected information for the following purposes:</p>
                <ul>
                  <li>Processing admissions and enrollment</li>
                  <li>Managing student records and academic progress</li>
                  <li>Communicating important notices and updates</li>
                  <li>Processing fee payments and financial aid</li>
                  <li>Improving our website and services</li>
                  <li>Complying with legal obligations</li>
                </ul>

                <h2 className="font-serif">Information Sharing</h2>
                <p>
                  We do not sell, trade, or rent your personal information to third parties.
                  We may share information in the following circumstances:
                </p>
                <ul>
                  <li>With government authorities as required by law</li>
                  <li>With affiliated educational boards and examination bodies</li>
                  <li>With service providers who assist in our operations</li>
                  <li>With parent/guardian consent for student-related matters</li>
                </ul>

                <h2 className="font-serif">Data Security</h2>
                <p>
                  We implement appropriate technical and organizational measures to protect
                  your personal information against unauthorized access, alteration, disclosure,
                  or destruction. However, no method of transmission over the internet is
                  completely secure.
                </p>

                <h2 className="font-serif">Your Rights</h2>
                <p>You have the right to:</p>
                <ul>
                  <li>Access your personal information we hold</li>
                  <li>Request correction of inaccurate data</li>
                  <li>Request deletion of your data (subject to legal requirements)</li>
                  <li>Opt-out of marketing communications</li>
                </ul>

                <h2 className="font-serif">Children&apos;s Privacy</h2>
                <p>
                  We are committed to protecting the privacy of children. For students under 18,
                  we obtain consent from parents or guardians before collecting personal information.
                </p>

                <h2 className="font-serif">Changes to This Policy</h2>
                <p>
                  We may update this Privacy Policy from time to time. We will notify you of any
                  changes by posting the new policy on this page and updating the &quot;Last updated&quot; date.
                </p>

                <h2 className="font-serif">Contact Us</h2>
                <p>
                  If you have questions about this Privacy Policy, please contact us at:
                </p>
                <ul>
                  <li>Email: privacy@academickundal.edu.in</li>
                  <li>Phone: +91 98765 43210</li>
                  <li>Address: Academic High & Jr. College, Main Road, Kundal, Dist. Sangli, Maharashtra - 416303</li>
                </ul>
              </CardContent>
            </Card>
          </div>
        </section>
      </main>
      <SiteFooter />
    </div>
  )
}
