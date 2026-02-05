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
import {
  Phone,
  Mail,
  MapPin,
  Clock,
  Send,
  MessageCircle,
  ExternalLink,
  Building,
  User,
  CheckCircle,
} from "lucide-react"

export default function ContactPage() {
  const [formSubmitted, setFormSubmitted] = useState(false)

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    setFormSubmitted(true)
  }

  const contactInfo = [
    {
      icon: Phone,
      title: "Phone",
      details: ["+91 98765 43210", "+91 02342 256789"],
      action: "tel:+919876543210",
      actionLabel: "Call Now",
    },
    {
      icon: Mail,
      title: "Email",
      details: ["info@academickundal.edu.in", "admissions@academickundal.edu.in"],
      action: "mailto:info@academickundal.edu.in",
      actionLabel: "Send Email",
    },
    {
      icon: MapPin,
      title: "Address",
      details: ["Academic High & Jr. College", "Main Road, Kundal", "Dist. Sangli, Maharashtra - 416303"],
      action: "https://maps.google.com",
      actionLabel: "Get Directions",
    },
    {
      icon: Clock,
      title: "Office Hours",
      details: ["Monday - Saturday", "9:00 AM - 5:00 PM", "Sunday: Closed"],
    },
  ]

  const departments = [
    { name: "Principal's Office", phone: "Ext. 101", email: "principal@academickundal.edu.in" },
    { name: "Admission Office", phone: "Ext. 102", email: "admissions@academickundal.edu.in" },
    { name: "Accounts Office", phone: "Ext. 103", email: "accounts@academickundal.edu.in" },
    { name: "Exam Cell", phone: "Ext. 104", email: "exams@academickundal.edu.in" },
    { name: "Library", phone: "Ext. 105", email: "library@academickundal.edu.in" },
    { name: "Sports Department", phone: "Ext. 106", email: "sports@academickundal.edu.in" },
  ]

  return (
    <div className="min-h-screen flex flex-col bg-background">
      <SiteHeader />
      <main className="flex-1">
        <PageHeader
          title="Contact Us"
          description="We'd love to hear from you. Reach out to us for any queries, feedback, or assistance."
          breadcrumbs={[{ label: "Contact", href: "/contact" }]}
        />

        {/* Contact Info Cards */}
        <section className="section-padding">
          <div className="container-wide">
            <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
              {contactInfo.map((item) => {
                const Icon = item.icon
                return (
                  <Card key={item.title} className="text-center">
                    <CardContent className="pt-6">
                      <div className="h-14 w-14 rounded-full bg-accent/10 flex items-center justify-center mx-auto mb-4">
                        <Icon className="h-6 w-6 text-accent" />
                      </div>
                      <h3 className="font-semibold text-lg text-foreground">{item.title}</h3>
                      <div className="mt-3 space-y-1">
                        {item.details.map((detail) => (
                          <p key={detail} className="text-sm text-muted-foreground">
                            {detail}
                          </p>
                        ))}
                      </div>
                      {item.action && (
                        <Button variant="link" className="mt-3 p-0 h-auto" asChild>
                          <a href={item.action} target="_blank" rel="noopener noreferrer">
                            {item.actionLabel}
                            <ExternalLink className="ml-1 h-3 w-3" />
                          </a>
                        </Button>
                      )}
                    </CardContent>
                  </Card>
                )
              })}
            </div>
          </div>
        </section>

        {/* Contact Form & Map */}
        <section className="section-padding bg-secondary/50">
          <div className="container-wide">
            <div className="grid lg:grid-cols-2 gap-8">
              {/* Contact Form */}
              <Card>
                <CardHeader>
                  <CardTitle className="flex items-center gap-2">
                    <MessageCircle className="h-5 w-5 text-accent" />
                    Send Us a Message
                  </CardTitle>
                  <CardDescription>
                    Fill out the form and we&apos;ll get back to you within 24-48 hours.
                  </CardDescription>
                </CardHeader>
                <CardContent>
                  {formSubmitted ? (
                    <div className="text-center py-12">
                      <div className="h-16 w-16 rounded-full bg-success/10 flex items-center justify-center mx-auto mb-4">
                        <CheckCircle className="h-8 w-8 text-success" />
                      </div>
                      <h3 className="text-xl font-semibold mb-2">Message Sent!</h3>
                      <p className="text-muted-foreground">
                        Thank you for contacting us. We&apos;ll respond shortly.
                      </p>
                      <Button
                        variant="outline"
                        className="mt-6 bg-transparent"
                        onClick={() => setFormSubmitted(false)}
                      >
                        Send Another Message
                      </Button>
                    </div>
                  ) : (
                    <form onSubmit={handleSubmit} className="space-y-4">
                      <div className="grid sm:grid-cols-2 gap-4">
                        <div className="space-y-2">
                          <Label htmlFor="name">Your Name *</Label>
                          <Input id="name" placeholder="Enter your name" required />
                        </div>
                        <div className="space-y-2">
                          <Label htmlFor="email">Email Address *</Label>
                          <Input id="email" type="email" placeholder="your@email.com" required />
                        </div>
                      </div>
                      <div className="grid sm:grid-cols-2 gap-4">
                        <div className="space-y-2">
                          <Label htmlFor="phone">Phone Number</Label>
                          <Input id="phone" type="tel" placeholder="+91 XXXXX XXXXX" />
                        </div>
                        <div className="space-y-2">
                          <Label htmlFor="subject">Subject *</Label>
                          <Select required>
                            <SelectTrigger>
                              <SelectValue placeholder="Select subject" />
                            </SelectTrigger>
                            <SelectContent>
                              <SelectItem value="admission">Admission Enquiry</SelectItem>
                              <SelectItem value="academic">Academic Query</SelectItem>
                              <SelectItem value="fees">Fee Related</SelectItem>
                              <SelectItem value="feedback">Feedback</SelectItem>
                              <SelectItem value="complaint">Complaint</SelectItem>
                              <SelectItem value="other">Other</SelectItem>
                            </SelectContent>
                          </Select>
                        </div>
                      </div>
                      <div className="space-y-2">
                        <Label htmlFor="message">Your Message *</Label>
                        <Textarea
                          id="message"
                          placeholder="Write your message here..."
                          rows={5}
                          required
                        />
                      </div>
                      <Button type="submit" className="w-full sm:w-auto">
                        <Send className="mr-2 h-4 w-4" />
                        Send Message
                      </Button>
                    </form>
                  )}
                </CardContent>
              </Card>

              {/* Map */}
              <div className="space-y-6">
                <Card className="overflow-hidden">
                  <div className="aspect-[4/3] bg-muted flex items-center justify-center">
                    <div className="text-center p-8">
                      <MapPin className="h-12 w-12 text-muted-foreground/50 mx-auto mb-4" />
                      <p className="text-muted-foreground">
                        Interactive map would be displayed here
                      </p>
                      <Button variant="outline" className="mt-4 bg-transparent" asChild>
                        <a
                          href="https://maps.google.com/?q=Kundal,Sangli,Maharashtra"
                          target="_blank"
                          rel="noopener noreferrer"
                        >
                          Open in Google Maps
                          <ExternalLink className="ml-2 h-4 w-4" />
                        </a>
                      </Button>
                    </div>
                  </div>
                </Card>

                {/* Quick Contact */}
                <Card className="bg-primary text-primary-foreground">
                  <CardContent className="p-6">
                    <h4 className="font-semibold text-lg mb-4">Quick Contact</h4>
                    <div className="space-y-3">
                      <a
                        href="tel:+919876543210"
                        className="flex items-center gap-3 p-3 bg-primary-foreground/10 rounded-lg hover:bg-primary-foreground/20 transition-colors"
                      >
                        <Phone className="h-5 w-5 text-accent" />
                        <span>+91 98765 43210</span>
                      </a>
                      <a
                        href="https://wa.me/919876543210"
                        target="_blank"
                        rel="noopener noreferrer"
                        className="flex items-center gap-3 p-3 bg-primary-foreground/10 rounded-lg hover:bg-primary-foreground/20 transition-colors"
                      >
                        <MessageCircle className="h-5 w-5 text-accent" />
                        <span>WhatsApp Us</span>
                      </a>
                    </div>
                  </CardContent>
                </Card>
              </div>
            </div>
          </div>
        </section>

        {/* Department Contacts */}
        <section className="section-padding">
          <div className="container-wide">
            <div className="text-center mb-12">
              <h2 className="text-3xl font-serif font-bold">Department Contacts</h2>
              <p className="mt-2 text-muted-foreground">
                Reach out to specific departments for specialized assistance
              </p>
            </div>
            <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
              {departments.map((dept) => (
                <Card key={dept.name}>
                  <CardContent className="p-6">
                    <div className="flex items-start gap-4">
                      <div className="h-10 w-10 rounded-full bg-secondary flex items-center justify-center shrink-0">
                        <Building className="h-5 w-5 text-foreground" />
                      </div>
                      <div>
                        <h4 className="font-semibold text-foreground">{dept.name}</h4>
                        <p className="text-sm text-muted-foreground mt-1">{dept.phone}</p>
                        <a
                          href={`mailto:${dept.email}`}
                          className="text-sm text-accent hover:underline"
                        >
                          {dept.email}
                        </a>
                      </div>
                    </div>
                  </CardContent>
                </Card>
              ))}
            </div>
          </div>
        </section>

        {/* Key Personnel */}
        <section className="section-padding bg-secondary/50">
          <div className="container-wide">
            <div className="text-center mb-12">
              <h2 className="text-3xl font-serif font-bold">Key Personnel</h2>
              <p className="mt-2 text-muted-foreground">
                Leadership team available for your queries
              </p>
            </div>
            <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6 max-w-4xl mx-auto">
              {[
                {
                  name: "Dr. Rajesh Patil",
                  role: "Principal",
                  email: "principal@academickundal.edu.in",
                  phone: "Ext. 101",
                },
                {
                  name: "Prof. Sunita Jadhav",
                  role: "Vice Principal",
                  email: "vp@academickundal.edu.in",
                  phone: "Ext. 102",
                },
                {
                  name: "Mr. Anil Deshmukh",
                  role: "Administrative Officer",
                  email: "admin@academickundal.edu.in",
                  phone: "Ext. 103",
                },
              ].map((person) => (
                <Card key={person.name}>
                  <CardContent className="p-6 text-center">
                    <div className="h-16 w-16 rounded-full bg-primary/10 flex items-center justify-center mx-auto mb-4">
                      <User className="h-8 w-8 text-primary" />
                    </div>
                    <h4 className="font-semibold text-foreground">{person.name}</h4>
                    <p className="text-sm text-accent">{person.role}</p>
                    <div className="mt-3 space-y-1 text-sm text-muted-foreground">
                      <p>{person.phone}</p>
                      <a href={`mailto:${person.email}`} className="hover:text-accent">
                        {person.email}
                      </a>
                    </div>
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
