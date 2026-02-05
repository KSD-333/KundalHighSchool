import { SiteHeader } from "@/components/layout/site-header"
import { SiteFooter } from "@/components/layout/site-footer"
import { PageHeader } from "@/components/layout/page-header"
import { Card, CardContent } from "@/components/ui/card"

export default function TermsPage() {
  return (
    <div className="min-h-screen flex flex-col bg-background">
      <SiteHeader />
      <main className="flex-1">
        <PageHeader
          title="Terms & Conditions"
          description="Last updated: January 2026"
          breadcrumbs={[
            { label: "Policies", href: "/policies" },
            { label: "Terms & Conditions", href: "/policies/terms" },
          ]}
        />

        <section className="section-padding">
          <div className="container-wide max-w-4xl">
            <Card>
              <CardContent className="p-8 prose prose-slate dark:prose-invert max-w-none">
                <h2 className="font-serif">Acceptance of Terms</h2>
                <p>
                  By accessing and using the Academic High & Jr. College, Kundal website
                  and services, you accept and agree to be bound by these Terms and Conditions.
                  If you do not agree to these terms, please do not use our website or services.
                </p>

                <h2 className="font-serif">Use of Website</h2>
                <p>You agree to use our website only for lawful purposes and in a way that:</p>
                <ul>
                  <li>Does not infringe upon the rights of others</li>
                  <li>Does not restrict or inhibit anyone else&apos;s use of the website</li>
                  <li>Does not violate any applicable laws or regulations</li>
                  <li>Does not transmit any harmful, threatening, or offensive content</li>
                </ul>

                <h2 className="font-serif">Admission Terms</h2>
                <p>
                  All admissions are subject to availability of seats and fulfillment of
                  eligibility criteria. The institution reserves the right to:
                </p>
                <ul>
                  <li>Accept or reject any application without stating reasons</li>
                  <li>Verify all documents and information provided</li>
                  <li>Cancel admission if any information is found false or misleading</li>
                  <li>Modify admission criteria and procedures</li>
                </ul>

                <h2 className="font-serif">Fee Payment</h2>
                <p>
                  All fees must be paid according to the schedule provided by the institution.
                  Please note:
                </p>
                <ul>
                  <li>Fees once paid are generally non-refundable</li>
                  <li>Late payment may attract penalties</li>
                  <li>Fee structure is subject to revision</li>
                  <li>Non-payment may result in denial of services</li>
                </ul>

                <h2 className="font-serif">Academic Policies</h2>
                <p>Students are required to:</p>
                <ul>
                  <li>Maintain minimum attendance as per board requirements</li>
                  <li>Adhere to academic integrity standards</li>
                  <li>Follow examination rules and regulations</li>
                  <li>Respect faculty, staff, and fellow students</li>
                </ul>

                <h2 className="font-serif">Intellectual Property</h2>
                <p>
                  All content on this website, including text, graphics, logos, images, and
                  software, is the property of Academic High & Jr. College, Kundal and is
                  protected by copyright laws. You may not reproduce, distribute, or modify
                  any content without prior written permission.
                </p>

                <h2 className="font-serif">Disclaimer</h2>
                <p>
                  The information provided on this website is for general informational purposes
                  only. While we strive to keep the information accurate and up-to-date, we make
                  no warranties or representations about the accuracy, completeness, or suitability
                  of the information.
                </p>

                <h2 className="font-serif">Limitation of Liability</h2>
                <p>
                  Academic High & Jr. College, Kundal shall not be liable for any direct,
                  indirect, incidental, or consequential damages arising from your use of our
                  website or services.
                </p>

                <h2 className="font-serif">Governing Law</h2>
                <p>
                  These Terms and Conditions are governed by the laws of India. Any disputes
                  shall be subject to the exclusive jurisdiction of courts in Sangli,
                  Maharashtra.
                </p>

                <h2 className="font-serif">Changes to Terms</h2>
                <p>
                  We reserve the right to modify these Terms and Conditions at any time.
                  Changes will be effective immediately upon posting on this page.
                </p>

                <h2 className="font-serif">Contact Information</h2>
                <p>For questions regarding these Terms and Conditions, contact us at:</p>
                <ul>
                  <li>Email: legal@academickundal.edu.in</li>
                  <li>Phone: +91 98765 43210</li>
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
