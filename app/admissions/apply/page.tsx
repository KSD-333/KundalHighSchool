"use client"

import React from "react"

import { useState } from "react"
import Link from "next/link"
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
import { Checkbox } from "@/components/ui/checkbox"
import { ArrowLeft, ArrowRight, CheckCircle, Upload } from "lucide-react"

const steps = [
  { title: "Personal Info", description: "Student details" },
  { title: "Academic Info", description: "Previous education" },
  { title: "Parent Info", description: "Guardian details" },
  { title: "Review", description: "Confirm & submit" },
]

export default function ApplyPage() {
  const [currentStep, setCurrentStep] = useState(0)
  const [formData, setFormData] = useState({
    firstName: "",
    lastName: "",
    dateOfBirth: "",
    gender: "",
    email: "",
    phone: "",
    address: "",
    city: "",
    pincode: "",
    previousSchool: "",
    lastClassCompleted: "",
    percentage: "",
    applyingFor: "",
    stream: "",
    fatherName: "",
    fatherOccupation: "",
    fatherPhone: "",
    motherName: "",
    motherOccupation: "",
    motherPhone: "",
    annualIncome: "",
    agreeTerms: false,
  })

  const handleInputChange = (field: string, value: string | boolean) => {
    setFormData((prev) => ({ ...prev, [field]: value }))
  }

  const nextStep = () => setCurrentStep((prev) => Math.min(prev + 1, steps.length - 1))
  const prevStep = () => setCurrentStep((prev) => Math.max(prev - 1, 0))

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    // Handle form submission
    alert("Application submitted successfully! We will contact you shortly.")
  }

  return (
    <div className="min-h-screen flex flex-col bg-background">
      <SiteHeader />
      <main className="flex-1">
        <PageHeader
          title="Online Application"
          description="Fill out the application form to begin your admission process"
          breadcrumbs={[
            { label: "Admissions", href: "/admissions" },
            { label: "Apply", href: "/admissions/apply" },
          ]}
        />

        <section className="section-padding">
          <div className="container-wide max-w-4xl">
            {/* Progress Steps */}
            <div className="mb-12">
              <div className="flex items-center justify-between">
                {steps.map((step, index) => (
                  <div key={step.title} className="flex items-center">
                    <div className="flex flex-col items-center">
                      <div
                        className={`w-10 h-10 rounded-full flex items-center justify-center font-semibold transition-colors ${
                          index < currentStep
                            ? "bg-success text-success-foreground"
                            : index === currentStep
                              ? "bg-accent text-accent-foreground"
                              : "bg-muted text-muted-foreground"
                        }`}
                      >
                        {index < currentStep ? (
                          <CheckCircle className="h-5 w-5" />
                        ) : (
                          index + 1
                        )}
                      </div>
                      <div className="mt-2 text-center hidden sm:block">
                        <p className="text-sm font-medium">{step.title}</p>
                        <p className="text-xs text-muted-foreground">{step.description}</p>
                      </div>
                    </div>
                    {index < steps.length - 1 && (
                      <div
                        className={`w-12 sm:w-24 h-1 mx-2 rounded ${
                          index < currentStep ? "bg-success" : "bg-muted"
                        }`}
                      />
                    )}
                  </div>
                ))}
              </div>
            </div>

            <form onSubmit={handleSubmit}>
              {/* Step 1: Personal Information */}
              {currentStep === 0 && (
                <Card>
                  <CardHeader>
                    <CardTitle>Personal Information</CardTitle>
                    <CardDescription>
                      Enter the student&apos;s personal details
                    </CardDescription>
                  </CardHeader>
                  <CardContent className="space-y-6">
                    <div className="grid sm:grid-cols-2 gap-4">
                      <div className="space-y-2">
                        <Label htmlFor="firstName">First Name *</Label>
                        <Input
                          id="firstName"
                          value={formData.firstName}
                          onChange={(e) => handleInputChange("firstName", e.target.value)}
                          placeholder="Enter first name"
                          required
                        />
                      </div>
                      <div className="space-y-2">
                        <Label htmlFor="lastName">Last Name *</Label>
                        <Input
                          id="lastName"
                          value={formData.lastName}
                          onChange={(e) => handleInputChange("lastName", e.target.value)}
                          placeholder="Enter last name"
                          required
                        />
                      </div>
                    </div>
                    <div className="grid sm:grid-cols-2 gap-4">
                      <div className="space-y-2">
                        <Label htmlFor="dob">Date of Birth *</Label>
                        <Input
                          id="dob"
                          type="date"
                          value={formData.dateOfBirth}
                          onChange={(e) => handleInputChange("dateOfBirth", e.target.value)}
                          required
                        />
                      </div>
                      <div className="space-y-2">
                        <Label htmlFor="gender">Gender *</Label>
                        <Select
                          value={formData.gender}
                          onValueChange={(value) => handleInputChange("gender", value)}
                        >
                          <SelectTrigger>
                            <SelectValue placeholder="Select gender" />
                          </SelectTrigger>
                          <SelectContent>
                            <SelectItem value="male">Male</SelectItem>
                            <SelectItem value="female">Female</SelectItem>
                            <SelectItem value="other">Other</SelectItem>
                          </SelectContent>
                        </Select>
                      </div>
                    </div>
                    <div className="grid sm:grid-cols-2 gap-4">
                      <div className="space-y-2">
                        <Label htmlFor="email">Email Address *</Label>
                        <Input
                          id="email"
                          type="email"
                          value={formData.email}
                          onChange={(e) => handleInputChange("email", e.target.value)}
                          placeholder="student@email.com"
                          required
                        />
                      </div>
                      <div className="space-y-2">
                        <Label htmlFor="phone">Phone Number *</Label>
                        <Input
                          id="phone"
                          type="tel"
                          value={formData.phone}
                          onChange={(e) => handleInputChange("phone", e.target.value)}
                          placeholder="+91 XXXXX XXXXX"
                          required
                        />
                      </div>
                    </div>
                    <div className="space-y-2">
                      <Label htmlFor="address">Full Address *</Label>
                      <Textarea
                        id="address"
                        value={formData.address}
                        onChange={(e) => handleInputChange("address", e.target.value)}
                        placeholder="House/Flat No., Street, Area"
                        rows={3}
                        required
                      />
                    </div>
                    <div className="grid sm:grid-cols-2 gap-4">
                      <div className="space-y-2">
                        <Label htmlFor="city">City *</Label>
                        <Input
                          id="city"
                          value={formData.city}
                          onChange={(e) => handleInputChange("city", e.target.value)}
                          placeholder="Enter city"
                          required
                        />
                      </div>
                      <div className="space-y-2">
                        <Label htmlFor="pincode">PIN Code *</Label>
                        <Input
                          id="pincode"
                          value={formData.pincode}
                          onChange={(e) => handleInputChange("pincode", e.target.value)}
                          placeholder="6 digit PIN"
                          required
                        />
                      </div>
                    </div>
                  </CardContent>
                </Card>
              )}

              {/* Step 2: Academic Information */}
              {currentStep === 1 && (
                <Card>
                  <CardHeader>
                    <CardTitle>Academic Information</CardTitle>
                    <CardDescription>
                      Details about previous education and course preference
                    </CardDescription>
                  </CardHeader>
                  <CardContent className="space-y-6">
                    <div className="space-y-2">
                      <Label htmlFor="previousSchool">Previous School Name *</Label>
                      <Input
                        id="previousSchool"
                        value={formData.previousSchool}
                        onChange={(e) => handleInputChange("previousSchool", e.target.value)}
                        placeholder="Enter previous school name"
                        required
                      />
                    </div>
                    <div className="grid sm:grid-cols-2 gap-4">
                      <div className="space-y-2">
                        <Label htmlFor="lastClass">Last Class Completed *</Label>
                        <Select
                          value={formData.lastClassCompleted}
                          onValueChange={(value) => handleInputChange("lastClassCompleted", value)}
                        >
                          <SelectTrigger>
                            <SelectValue placeholder="Select class" />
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
                        <Label htmlFor="percentage">Percentage Obtained *</Label>
                        <Input
                          id="percentage"
                          value={formData.percentage}
                          onChange={(e) => handleInputChange("percentage", e.target.value)}
                          placeholder="e.g., 85.5%"
                          required
                        />
                      </div>
                    </div>
                    <div className="grid sm:grid-cols-2 gap-4">
                      <div className="space-y-2">
                        <Label htmlFor="applyingFor">Applying For *</Label>
                        <Select
                          value={formData.applyingFor}
                          onValueChange={(value) => handleInputChange("applyingFor", value)}
                        >
                          <SelectTrigger>
                            <SelectValue placeholder="Select class" />
                          </SelectTrigger>
                          <SelectContent>
                            {[6, 7, 8, 9, 10, 11, 12].map((cls) => (
                              <SelectItem key={cls} value={cls.toString()}>
                                Class {cls}
                              </SelectItem>
                            ))}
                          </SelectContent>
                        </Select>
                      </div>
                      {(formData.applyingFor === "11" || formData.applyingFor === "12") && (
                        <div className="space-y-2">
                          <Label htmlFor="stream">Preferred Stream *</Label>
                          <Select
                            value={formData.stream}
                            onValueChange={(value) => handleInputChange("stream", value)}
                          >
                            <SelectTrigger>
                              <SelectValue placeholder="Select stream" />
                            </SelectTrigger>
                            <SelectContent>
                              <SelectItem value="science">Science</SelectItem>
                              <SelectItem value="commerce">Commerce</SelectItem>
                              <SelectItem value="arts">Arts</SelectItem>
                            </SelectContent>
                          </Select>
                        </div>
                      )}
                    </div>
                    <div className="space-y-2">
                      <Label>Upload Mark Sheet (Last Year)</Label>
                      <div className="border-2 border-dashed border-border rounded-lg p-8 text-center hover:border-accent/50 transition-colors cursor-pointer">
                        <Upload className="h-8 w-8 mx-auto text-muted-foreground mb-2" />
                        <p className="text-sm text-muted-foreground">
                          Click to upload or drag and drop
                        </p>
                        <p className="text-xs text-muted-foreground mt-1">
                          PDF, JPG, PNG (Max 5MB)
                        </p>
                      </div>
                    </div>
                  </CardContent>
                </Card>
              )}

              {/* Step 3: Parent Information */}
              {currentStep === 2 && (
                <Card>
                  <CardHeader>
                    <CardTitle>Parent / Guardian Information</CardTitle>
                    <CardDescription>
                      Enter details of parent or legal guardian
                    </CardDescription>
                  </CardHeader>
                  <CardContent className="space-y-6">
                    <div className="p-4 bg-secondary/50 rounded-lg">
                      <h4 className="font-semibold mb-4">Father&apos;s Details</h4>
                      <div className="grid sm:grid-cols-3 gap-4">
                        <div className="space-y-2">
                          <Label htmlFor="fatherName">Full Name *</Label>
                          <Input
                            id="fatherName"
                            value={formData.fatherName}
                            onChange={(e) => handleInputChange("fatherName", e.target.value)}
                            placeholder="Father's name"
                            required
                          />
                        </div>
                        <div className="space-y-2">
                          <Label htmlFor="fatherOccupation">Occupation</Label>
                          <Input
                            id="fatherOccupation"
                            value={formData.fatherOccupation}
                            onChange={(e) => handleInputChange("fatherOccupation", e.target.value)}
                            placeholder="Occupation"
                          />
                        </div>
                        <div className="space-y-2">
                          <Label htmlFor="fatherPhone">Phone Number *</Label>
                          <Input
                            id="fatherPhone"
                            type="tel"
                            value={formData.fatherPhone}
                            onChange={(e) => handleInputChange("fatherPhone", e.target.value)}
                            placeholder="+91 XXXXX XXXXX"
                            required
                          />
                        </div>
                      </div>
                    </div>
                    <div className="p-4 bg-secondary/50 rounded-lg">
                      <h4 className="font-semibold mb-4">Mother&apos;s Details</h4>
                      <div className="grid sm:grid-cols-3 gap-4">
                        <div className="space-y-2">
                          <Label htmlFor="motherName">Full Name *</Label>
                          <Input
                            id="motherName"
                            value={formData.motherName}
                            onChange={(e) => handleInputChange("motherName", e.target.value)}
                            placeholder="Mother's name"
                            required
                          />
                        </div>
                        <div className="space-y-2">
                          <Label htmlFor="motherOccupation">Occupation</Label>
                          <Input
                            id="motherOccupation"
                            value={formData.motherOccupation}
                            onChange={(e) => handleInputChange("motherOccupation", e.target.value)}
                            placeholder="Occupation"
                          />
                        </div>
                        <div className="space-y-2">
                          <Label htmlFor="motherPhone">Phone Number *</Label>
                          <Input
                            id="motherPhone"
                            type="tel"
                            value={formData.motherPhone}
                            onChange={(e) => handleInputChange("motherPhone", e.target.value)}
                            placeholder="+91 XXXXX XXXXX"
                            required
                          />
                        </div>
                      </div>
                    </div>
                    <div className="space-y-2">
                      <Label htmlFor="annualIncome">Annual Family Income</Label>
                      <Select
                        value={formData.annualIncome}
                        onValueChange={(value) => handleInputChange("annualIncome", value)}
                      >
                        <SelectTrigger>
                          <SelectValue placeholder="Select income range" />
                        </SelectTrigger>
                        <SelectContent>
                          <SelectItem value="below-1">Below 1 Lakh</SelectItem>
                          <SelectItem value="1-3">1 - 3 Lakhs</SelectItem>
                          <SelectItem value="3-5">3 - 5 Lakhs</SelectItem>
                          <SelectItem value="5-10">5 - 10 Lakhs</SelectItem>
                          <SelectItem value="above-10">Above 10 Lakhs</SelectItem>
                        </SelectContent>
                      </Select>
                      <p className="text-xs text-muted-foreground mt-1">
                        Required for scholarship eligibility assessment
                      </p>
                    </div>
                  </CardContent>
                </Card>
              )}

              {/* Step 4: Review */}
              {currentStep === 3 && (
                <Card>
                  <CardHeader>
                    <CardTitle>Review Your Application</CardTitle>
                    <CardDescription>
                      Please review all information before submitting
                    </CardDescription>
                  </CardHeader>
                  <CardContent className="space-y-6">
                    <div className="grid md:grid-cols-2 gap-6">
                      <div className="space-y-4">
                        <h4 className="font-semibold text-accent">Personal Details</h4>
                        <dl className="space-y-2 text-sm">
                          <div className="flex justify-between">
                            <dt className="text-muted-foreground">Name:</dt>
                            <dd className="font-medium">{formData.firstName} {formData.lastName}</dd>
                          </div>
                          <div className="flex justify-between">
                            <dt className="text-muted-foreground">Email:</dt>
                            <dd className="font-medium">{formData.email || "-"}</dd>
                          </div>
                          <div className="flex justify-between">
                            <dt className="text-muted-foreground">Phone:</dt>
                            <dd className="font-medium">{formData.phone || "-"}</dd>
                          </div>
                          <div className="flex justify-between">
                            <dt className="text-muted-foreground">City:</dt>
                            <dd className="font-medium">{formData.city || "-"}</dd>
                          </div>
                        </dl>
                      </div>
                      <div className="space-y-4">
                        <h4 className="font-semibold text-accent">Academic Details</h4>
                        <dl className="space-y-2 text-sm">
                          <div className="flex justify-between">
                            <dt className="text-muted-foreground">Previous School:</dt>
                            <dd className="font-medium">{formData.previousSchool || "-"}</dd>
                          </div>
                          <div className="flex justify-between">
                            <dt className="text-muted-foreground">Last Class:</dt>
                            <dd className="font-medium">{formData.lastClassCompleted ? `Class ${formData.lastClassCompleted}` : "-"}</dd>
                          </div>
                          <div className="flex justify-between">
                            <dt className="text-muted-foreground">Applying For:</dt>
                            <dd className="font-medium">{formData.applyingFor ? `Class ${formData.applyingFor}` : "-"}</dd>
                          </div>
                          {formData.stream && (
                            <div className="flex justify-between">
                              <dt className="text-muted-foreground">Stream:</dt>
                              <dd className="font-medium capitalize">{formData.stream}</dd>
                            </div>
                          )}
                        </dl>
                      </div>
                    </div>
                    <div className="pt-4 border-t">
                      <div className="flex items-start space-x-2">
                        <Checkbox
                          id="terms"
                          checked={formData.agreeTerms}
                          onCheckedChange={(checked) =>
                            handleInputChange("agreeTerms", checked === true)
                          }
                        />
                        <label
                          htmlFor="terms"
                          className="text-sm leading-relaxed peer-disabled:cursor-not-allowed peer-disabled:opacity-70"
                        >
                          I hereby declare that all the information provided is true and correct
                          to the best of my knowledge. I have read and agree to the{" "}
                          <Link href="/policies/terms" className="text-accent hover:underline">
                            Terms & Conditions
                          </Link>{" "}
                          and{" "}
                          <Link href="/policies/privacy" className="text-accent hover:underline">
                            Privacy Policy
                          </Link>
                          .
                        </label>
                      </div>
                    </div>
                  </CardContent>
                </Card>
              )}

              {/* Navigation Buttons */}
              <div className="flex justify-between mt-8">
                <Button
                  type="button"
                  variant="outline"
                  onClick={prevStep}
                  disabled={currentStep === 0}
                >
                  <ArrowLeft className="mr-2 h-4 w-4" />
                  Previous
                </Button>
                {currentStep < steps.length - 1 ? (
                  <Button type="button" onClick={nextStep}>
                    Next
                    <ArrowRight className="ml-2 h-4 w-4" />
                  </Button>
                ) : (
                  <Button type="submit" disabled={!formData.agreeTerms}>
                    Submit Application
                    <CheckCircle className="ml-2 h-4 w-4" />
                  </Button>
                )}
              </div>
            </form>
          </div>
        </section>
      </main>
      <SiteFooter />
    </div>
  )
}
