import { Header } from "@/components/header"
import { Footer } from "@/components/footer"
import { Card } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Building2, FileCheck2, Globe2, BadgeCheck, Building, Landmark, Factory, Receipt, CheckCircle2, Mail, Phone } from "lucide-react"

export default function BusinessServicesPage() {
  const services = [
    {
      icon: Globe2,
      title: "Visa Applications",
      description:
        "Complete guidance and submission support for South African and international visa categories.",
      details: [
        "Tourist, work, study, spousal, and business visas",
        "Document checklist, application forms, submission booking",
        "Cover letters and supporting documents preparation",
        "Tracking updates until decision",
      ],
      cta: "Start Visa Application",
      color: "bg-blue-600",
    },
    {
      icon: Building2,
      title: "Business Registration",
      description:
        "Register your company fast with CIPC, with correct structure and documents from day one.",
      details: [
        "Private company (Pty) Ltd, Sole Proprietor, Partnerships",
        "Name reservation and company documents (CoR forms)",
        "MOI setup and initial director records",
        "BEE affidavit basics guidance",
      ],
      cta: "Register a Company",
      color: "bg-green-600",
    },
    {
      icon: Landmark,
      title: "CIPC Services",
      description:
        "End-to-end CIPC filings and updates to keep your entity compliant and up to date.",
      details: [
        "Annual returns filing",
        "Director amendments and share updates",
        "Company name changes and conversions",
        "Reinstatements and certificate re-issues",
      ],
      cta: "Request CIPC Service",
      color: "bg-purple-600",
    },
    {
      icon: Receipt,
      title: "SARS & Tax",
      description:
        "Tax registrations and ongoing compliance so you can operate confidently with the authorities.",
      details: [
        "Income Tax, VAT, PAYE/UIF/SDL registrations",
        "Tax clearance PIN (Good Standing/Tender)",
        "Tax number retrieval and SARS profile setup",
        "Provisional tax reminders and submissions guidance",
      ],
      cta: "Get Tax Help",
      color: "bg-orange-600",
    },
    {
      icon: Factory,
      title: "CIDB Registration",
      description:
        "Construction Industry Development Board registration and upgrades for contractors.",
      details: [
        "New CIDB registrations (Grades 1–9)",
        "Annual updates and grading reviews",
        "Supporting documents compilation",
        "Compliance checklist and submission",
      ],
      cta: "Register with CIDB",
      color: "bg-red-600",
    },
    {
      icon: BadgeCheck,
      title: "Tax Clearance",
      description:
        "Obtain or renew your Tax Clearance PIN quickly for tenders and contracts.",
      details: [
        "Good Standing and Tender Compliance",
        "SARS status check and issue resolution",
        "PIN generation and verification guidance",
        "Annual renewals and reminders",
      ],
      cta: "Request Tax Clearance",
      color: "bg-indigo-600",
    },
  ]

  const process = [
    { step: "1", title: "Consultation", text: "We assess your needs and advise the best route." },
    { step: "2", title: "Documents", text: "You send documents via email/WhatsApp; we verify and prepare." },
    { step: "3", title: "Submission", text: "We submit to CIPC/SARS/CIDB/Home Affairs/Embassy as applicable." },
    { step: "4", title: "Follow-up", text: "We track, keep you updated, and deliver the final outcome." },
  ]

  return (
    <main className="min-h-screen">
      <Header />

      <section className="bg-gradient-to-br from-blue-50 to-white py-16">
        <div className="max-w-7xl mx-auto px-6">
          <div className="text-center max-w-3xl mx-auto mb-12">
            <h1 className="text-4xl lg:text-5xl font-serif font-bold text-gray-900">
              Business & Compliance Services
            </h1>
            <p className="text-lg text-gray-600 mt-4">
              We help entrepreneurs and companies with registrations, compliance, and official documents so you can
              focus on growing your business.
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {services.map((service, idx) => (
              <Card key={idx} className="p-8 hover:shadow-2xl transition-all duration-500 bg-white border-0 shadow-lg">
                <div className="space-y-6">
                  <div className={`w-16 h-16 ${service.color} rounded-3xl flex items-center justify-center`}>
                    <service.icon className="w-8 h-8 text-white" />
                  </div>
                  <h2 className="text-xl font-serif font-medium text-gray-900">{service.title}</h2>
                  <p className="text-gray-600 leading-relaxed">{service.description}</p>
                  <ul className="space-y-3">
                    {service.details.map((d, i) => (
                      <li key={i} className="flex items-start space-x-3 text-sm">
                        <CheckCircle2 className="w-4 h-4 text-green-500 flex-shrink-0 mt-0.5" />
                        <span className="text-gray-700">{d}</span>
                      </li>
                    ))}
                  </ul>
                  <Button className="bg-blue-600 hover:bg-blue-700 text-white">{service.cta}</Button>
                </div>
              </Card>
            ))}
          </div>
        </div>
      </section>

      <section className="py-16 bg-gray-50">
        <div className="max-w-7xl mx-auto px-6">
          <div className="text-center mb-12">
            <h2 className="text-3xl lg:text-4xl font-serif font-light text-gray-900">How It Works</h2>
            <p className="text-gray-600 mt-2">Simple, transparent steps from start to finish</p>
          </div>
          <div className="grid md:grid-cols-4 gap-6">
            {process.map((p) => (
              <Card key={p.step} className="p-6 bg-white border-0 shadow-lg text-center">
                <div className="w-10 h-10 rounded-full bg-blue-600 text-white flex items-center justify-center mx-auto mb-4 font-semibold">
                  {p.step}
                </div>
                <h3 className="font-serif font-medium text-gray-900">{p.title}</h3>
                <p className="text-gray-600 mt-2 text-sm leading-relaxed">{p.text}</p>
              </Card>
            ))}
          </div>
        </div>
      </section>

      <section className="py-16">
        <div className="max-w-5xl mx-auto px-6 text-center">
          <h2 className="text-3xl lg:text-4xl font-serif font-light text-gray-900 mb-4">Ready to get started?</h2>
          <p className="text-gray-600 mb-8">
            Tell us what you need help with and we’ll reply with requirements, timelines, and costs.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <a href="#contact" className="inline-block">
              <Button size="lg" className="bg-blue-600 hover:bg-blue-700 text-white px-8 py-3">Contact Us</Button>
            </a>
            <a href="mailto:info@marclink.co.za" className="inline-block">
              <Button size="lg" variant="outline" className="border-blue-600 text-blue-600 hover:bg-blue-50 px-8 py-3">
                Email info@marclink.co.za
              </Button>
            </a>
          </div>
          <div className="flex items-center justify-center space-x-6 text-gray-600 mt-6">
            <div className="flex items-center space-x-2">
              <Phone className="w-4 h-4" />
              <span>079 664 4820</span>
            </div>
            <div className="flex items-center space-x-2">
              <Mail className="w-4 h-4" />
              <span>info@marclink.co.za</span>
            </div>
          </div>
        </div>
      </section>

      <Footer />
    </main>
  )
}
