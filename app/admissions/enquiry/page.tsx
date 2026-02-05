"use client"

import React from "react"

import { useState } from "react"
import { SiteHeader } from "@/components/layout/site-header"
import { SiteFooter } from "@/components/layout/site-footer"
import { PageHeader } from "@/components/layout/page-header"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Textarea } from "@/components/ui/textarea"
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select"
import { Phone, Mail, MapPin, Clock, Send, MessageSquare } from "lucide-react"

export default function EnquiryPage() {
  const [formSubmitted, setFormSubmitted] = useState(false)

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    setFormSubmitted(true)
  }

  return (
    <div className="min-h-screen flex flex-col bg-background">
      <SiteHeader />
      <main className="flex-1">
        <PageHeader
          title="Admission Enquiry"
          description="Have questions about admissions? We're here to help. Fill out the form below and we'll get back to you shortly."
          breadcrumbs={[
            { label: "Admissions", href: "/admissions" },
            { label: "Enquiry", href: "/admissions/enquiry" },
          ]}
        />

        <section className="section-padding">
          <div className="container-wide">
            <div className="grid lg:grid-cols-3 gap-8">
              {/* Contact Information */}
              <div className="lg:col-span-1 space-y-6">
                <Card>
                  <CardHeader>
                    <CardTitle className="flex items-center gap-2">
                      <MessageSquare className="h-5 w-5 text-accent" />
                      Get in Touch
                    </CardTitle>
                    <CardDescription>
                      Reach out to our admission team through any of these channels
                    </CardDescription>
                  </CardHeader>
                  <CardContent className="space-y-6">
                    <div className="flex items-start gap-4">
                      <div className="h-10 w-10 rounded-full bg-accent/10 flex items-center justify-center shrink-0">
                        <Phone className="h-5 w-5 text-accent" />
                      </div>
                      <div>
                        <p className="font-medium">Phone</p>
                        <p className="text-sm text-muted-foreground">+91 98765 43210</p>
                        <p className="text-sm text-muted-foreground">+91 02342 256789</p>
                      </div>
                    </div>
                    <div className="flex items-start gap-4">
                      <div className="h-10 w-10 rounded-full bg-accent/10 flex items-center justify-center shrink-0">
                        <Mail className="h-5 w-5 text-accent" />
                      </div>
                      <div>
                        <p className="font-medium">Email</p>
                        <p className="text-sm text-muted-foreground">admissions@academickundal.edu.in</p>
                        <p className="text-sm text-muted-foreground">info@academickundal.edu.in</p>
                      </div>
                    </div>
                    <div className="flex items-start gap-4">
                      <div className="h-10 w-10 rounded-full bg-accent/10 flex items-center justify-center shrink-0">
                        <MapPin className="h-5 w-5 text-accent" />
                      </div>
                      <div>
                        <p className="font-medium">Address</p>
                        <p className="text-sm text-muted-foreground">
                          Academic High & Jr. College<br />
                          Main Road, Kundal<br />
                          Dist. Sangli, Maharashtra - 416303
                        </p>
                      </div>
                    </div>
                    <div className="flex items-start gap-4">
                      <div className="h-10 w-10 rounded-full bg-accent/10 flex items-center justify-center shrink-0">
                        <Clock className="h-5 w-5 text-accent" />
                      </div>
                      <div>
                        <p className="font-medium">Office Hours</p>
                        <p className="text-sm text-muted-foreground">Monday - Saturday</p>
                        <p className="text-sm text-muted-foreground">9:00 AM - 5:00 PM</p>
                      </div>
                    </div>
                  </CardContent>
                </Card>

                <Card className="bg-primary text-primary-foreground">
                  <CardContent className="p-6">
                    <h4 className="font-semibold mb-2">Campus Visit</h4>
                    <p className="text-sm text-primary-foreground/80 mb-4">
                      Schedule a campus tour to see our facilities and meet our faculty in person.
                    </p>
                    <Button variant="secondary" size="sm">
                      Book a Visit
                    </Button>
                  </CardContent>
                </Card>
              </div>

              {/* Enquiry Form */}
              <div className="lg:col-span-2">
                <Card>
                  <CardHeader>
                    <CardTitle>Enquiry Form</CardTitle>
                    <CardDescription>
                      Fill out the form below and our admission team will respond within 24-48 hours
                    </CardDescription>
                  </CardHeader>
                  <CardContent>
                    {formSubmitted ? (
                      <div className="text-center py-12">
                        <div className="h-16 w-16 rounded-full bg-success/10 flex items-center justify-center mx-auto mb-4">
                          <Send className="h-8 w-8 text-success" />
                        </div>
                        <h3 className="text-xl font-semibold mb-2">Thank You!</h3>
                        <p className="text-muted-foreground max-w-md mx-auto">
                          Your enquiry has been submitted successfully. Our admission team will
                          contact you within 24-48 hours.
                        </p>
                        <Button
                          variant="outline"
                          className="mt-6 bg-transparent"
                          onClick={() => setFormSubmitted(false)}
                        >
                          Submit Another Enquiry
                        </Button>
                      </div>
                    ) : (
                      <form onSubmit={handleSubmit} className="space-y-6">
                        <div className="grid sm:grid-cols-2 gap-4">
                          <div className="space-y-2">
                            <Label htmlFor="studentName">Student Name *</Label>
                            <Input
                              id="studentName"
                              placeholder="Enter student's full name"
                              required
                            />
                          </div>
                          <div className="space-y-2">
                            <Label htmlFor="parentName">Parent/Guardian Name *</Label>
                            <Input
                              id="parentName"
                              placeholder="Enter parent's name"
                              required
                            />
                          </div>
                        </div>
                        <div className="grid sm:grid-cols-2 gap-4">
                          <div className="space-y-2">
                            <Label htmlFor="email">Email Address *</Label>
                            <Input
                              id="email"
                              type="email"
                              placeholder="your@email.com"
                              required
                            />
                          </div>
                          <div className="space-y-2">
                            <Label htmlFor="phone">Phone Number *</Label>
                            <Input
                              id="phone"
                              type="tel"
                              placeholder="+91 XXXXX XXXXX"
                              required
                            />
                          </div>
                        </div>
                        <div className="grid sm:grid-cols-2 gap-4">
                          <div className="space-y-2">
                            <Label htmlFor="currentClass">Current Class</Label>
                            <Select>
                              <SelectTrigger>
                                <SelectValue placeholder="Select current class" />
                              </SelectTrigger>
                              <SelectContent>
                                {[5, 6, 7, 8, 9, 10, 11].map((cls) => (
                                  <SelectItem key={cls} value={cls.toString()}>
                                    Class {cls}
                                  </SelectItem>
                                ))}
                              </SelectContent>
                            </Select>
                          </div>
                          <div className="space-y-2">
                            <Label htmlFor="enquiryFor">Enquiry For *</Label>
                            <Select required>
                              <SelectTrigger>
                                <SelectValue placeholder="Select program" />
                              </SelectTrigger>
                              <SelectContent>
                                <SelectItem value="high-school">High School (6-10)</SelectItem>
                                <SelectItem value="jr-science">Jr. College - Science</SelectItem>
                                <SelectItem value="jr-commerce">Jr. College - Commerce</SelectItem>
                                <SelectItem value="jr-arts">Jr. College - Arts</SelectItem>
                              </SelectContent>
                            </Select>
                          </div>
                        </div>
                        <div className="space-y-2">
                          <Label htmlFor="subject">Subject of Enquiry *</Label>
                          <Select required>
                            <SelectTrigger>
                              <SelectValue placeholder="What would you like to know about?" />
                            </SelectTrigger>
                            <SelectContent>
                              <SelectItem value="admission-process">Admission Process</SelectItem>
                              <SelectItem value="fee-structure">Fee Structure</SelectItem>
                              <SelectItem value="scholarships">Scholarships</SelectItem>
                              <SelectItem value="curriculum">Curriculum & Syllabus</SelectItem>
                              <SelectItem value="facilities">Campus & Facilities</SelectItem>
                              <SelectItem value="transport">Transportation</SelectItem>
                              <SelectItem value="other">Other</SelectItem>
                            </SelectContent>
                          </Select>
                        </div>
                        <div className="space-y-2">
                          <Label htmlFor="message">Your Message *</Label>
                          <Textarea
                            id="message"
                            placeholder="Please describe your enquiry in detail..."
                            rows={5}
                            required
                          />
                        </div>
                        <div className="space-y-2">
                          <Label htmlFor="preferredContact">Preferred Contact Method</Label>
                          <Select>
                            <SelectTrigger>
                              <SelectValue placeholder="How should we reach you?" />
                            </SelectTrigger>
                            <SelectContent>
                              <SelectItem value="phone-call">Phone Call</SelectItem>
                              <SelectItem value="whatsapp">WhatsApp</SelectItem>
                              <SelectItem value="email">Email</SelectItem>
                              <SelectItem value="any">Any</SelectItem>
                            </SelectContent>
                          </Select>
                        </div>
                        <Button type="submit" size="lg" className="w-full sm:w-auto">
                          <Send className="mr-2 h-4 w-4" />
                          Submit Enquiry
                        </Button>
                      </form>
                    )}
                  </CardContent>
                </Card>
              </div>
            </div>
          </div>
        </section>

        {/* FAQ Section */}
        <section className="section-padding bg-secondary/50">
          <div className="container-wide">
            <div className="text-center mb-12">
              <h2 className="text-3xl font-serif font-bold">Frequently Asked Questions</h2>
              <p className="mt-2 text-muted-foreground">Quick answers to common queries</p>
            </div>
            <div className="grid md:grid-cols-2 gap-6 max-w-4xl mx-auto">
              {[
                {
                  question: "What is the admission process?",
                  answer:
                    "The admission process includes submitting an application form, document verification, entrance assessment (for junior college), and fee payment upon selection.",
                },
                {
                  question: "Is there an entrance exam?",
                  answer:
                    "For High School admissions, we consider previous academic records. For Junior College, a merit-based selection is done based on SSC marks.",
                },
                {
                  question: "What are the available payment options?",
                  answer:
                    "We accept cash, cheque, DD, and online payments. EMI options are available for eligible families through partner banks.",
                },
                {
                  question: "Are scholarships available?",
                  answer:
                    "Yes, we offer merit-based scholarships for toppers and need-based concessions for economically weaker sections. Contact the admission office for details.",
                },
              ].map((faq) => (
                <Card key={faq.question}>
                  <CardHeader>
                    <CardTitle className="text-base">{faq.question}</CardTitle>
                  </CardHeader>
                  <CardContent>
                    <p className="text-sm text-muted-foreground">{faq.answer}</p>
                  </CardContent>
                </Card>
              ))}
            </div>
          </div>
        </section>
      </main>
      <SiteFooter />
    </div>
  )
}
