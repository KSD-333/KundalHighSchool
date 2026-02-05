import Link from "next/link"
import { Phone, Mail, MapPin, Facebook, Instagram, Twitter, Youtube, Linkedin, Download } from "lucide-react"
import { siteConfig } from "@/lib/data"

const quickLinks = [
  { name: "About Us", href: "/about" },
  { name: "Academics", href: "/academics" },
  { name: "Campus Life", href: "/campus-life" },
  { name: "Achievements", href: "/achievements" },
  { name: "Gallery", href: "/gallery" },
  { name: "Notices", href: "/notices" },
]

const admissionLinks = [
  { name: "Admission Process", href: "/admissions" },
  { name: "Fee Structure", href: "/admissions#fees" },
  { name: "Scholarships", href: "/admissions#scholarships" },
  { name: "Apply Online", href: "/admissions/apply" },
  { name: "Contact Admissions", href: "/contact" },
]

const policyLinks = [
  { name: "Privacy Policy", href: "/policies/privacy-policy" },
  { name: "Terms of Service", href: "/policies/terms-of-service" },
  { name: "Refund Policy", href: "/policies/refund-policy" },
  { name: "Child Safety", href: "/policies/child-safety-policy" },
]

const socialLinks = [
  { name: "Facebook", icon: Facebook, href: siteConfig.socialLinks.facebook },
  { name: "Instagram", icon: Instagram, href: siteConfig.socialLinks.instagram },
  { name: "Twitter", icon: Twitter, href: siteConfig.socialLinks.twitter },
  { name: "YouTube", icon: Youtube, href: siteConfig.socialLinks.youtube },
  { name: "LinkedIn", icon: Linkedin, href: siteConfig.socialLinks.linkedin },
]

export function SiteFooter() {
  return (
    <footer className="bg-primary text-primary-foreground">
      {/* Main footer */}
      <div className="container-wide py-12 md:py-16">
        <div className="grid gap-8 md:grid-cols-2 lg:grid-cols-4">
          {/* About section */}
          <div className="lg:col-span-1">
            <Link href="/" className="inline-flex items-center gap-3">
              <div className="flex h-12 w-12 items-center justify-center rounded-lg bg-accent text-accent-foreground font-serif font-bold text-xl">
                A
              </div>
              <div>
                <div className="font-serif text-lg font-bold">Academic</div>
                <div className="text-sm text-primary-foreground/80">
                  High & Jr. College, Kundal
                </div>
              </div>
            </Link>
            <p className="mt-4 text-sm leading-relaxed text-primary-foreground/80">
              Shaping futures through quality education since 1985. Committed to
              academic excellence, character building, and holistic development.
            </p>
            <div className="mt-6 flex gap-3">
              {socialLinks.map((social) => (
                <a
                  key={social.name}
                  href={social.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex h-9 w-9 items-center justify-center rounded-full bg-primary-foreground/10 transition-colors hover:bg-accent hover:text-accent-foreground"
                  aria-label={social.name}
                >
                  <social.icon className="h-4 w-4" />
                </a>
              ))}
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h3 className="font-serif text-lg font-semibold">Quick Links</h3>
            <ul className="mt-4 space-y-2">
              {quickLinks.map((link) => (
                <li key={link.name}>
                  <Link
                    href={link.href}
                    className="text-sm text-primary-foreground/80 transition-colors hover:text-accent"
                  >
                    {link.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Admissions */}
          <div>
            <h3 className="font-serif text-lg font-semibold">Admissions</h3>
            <ul className="mt-4 space-y-2">
              {admissionLinks.map((link) => (
                <li key={link.name}>
                  <Link
                    href={link.href}
                    className="text-sm text-primary-foreground/80 transition-colors hover:text-accent"
                  >
                    {link.name}
                  </Link>
                </li>
              ))}
            </ul>
            <a
              href="/prospectus.pdf"
              className="mt-4 inline-flex items-center gap-2 rounded-lg bg-accent px-4 py-2 text-sm font-semibold text-accent-foreground transition-transform hover:scale-105"
            >
              <Download className="h-4 w-4" />
              Download Prospectus
            </a>
          </div>

          {/* Contact Info */}
          <div>
            <h3 className="font-serif text-lg font-semibold">Contact Us</h3>
            <ul className="mt-4 space-y-3">
              <li className="flex gap-3 text-sm">
                <MapPin className="h-5 w-5 shrink-0 text-accent" />
                <span className="text-primary-foreground/80">{siteConfig.address}</span>
              </li>
              <li>
                <a
                  href={`tel:${siteConfig.phone}`}
                  className="flex gap-3 text-sm text-primary-foreground/80 transition-colors hover:text-accent"
                >
                  <Phone className="h-5 w-5 shrink-0 text-accent" />
                  <span>{siteConfig.phone}</span>
                </a>
              </li>
              <li>
                <a
                  href={`mailto:${siteConfig.email}`}
                  className="flex gap-3 text-sm text-primary-foreground/80 transition-colors hover:text-accent"
                >
                  <Mail className="h-5 w-5 shrink-0 text-accent" />
                  <span>{siteConfig.email}</span>
                </a>
              </li>
            </ul>
          </div>
        </div>
      </div>

      {/* Bottom bar */}
      <div className="border-t border-primary-foreground/10">
        <div className="container-wide flex flex-col items-center justify-between gap-4 py-6 md:flex-row">
          <p className="text-sm text-primary-foreground/70">
            &copy; {new Date().getFullYear()} Academic High & Jr. College, Kundal. All rights
            reserved.
          </p>
          <nav className="flex flex-wrap justify-center gap-4">
            {policyLinks.map((link) => (
              <Link
                key={link.name}
                href={link.href}
                className="text-sm text-primary-foreground/70 transition-colors hover:text-accent"
              >
                {link.name}
              </Link>
            ))}
          </nav>
        </div>
      </div>
    </footer>
  )
}
