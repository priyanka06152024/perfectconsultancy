
import { Link } from "react-router-dom";
import {
  ArrowUpRight,
  ArrowRight,
  ShieldCheck,
  Building2,
  FileCheck,
  Utensils,
  Globe,
  Flame,
  Award,
  Search,
  MapPin,
  Palette,
  Megaphone,
  Monitor,
  Sparkles,
  Landmark,
  ClipboardCheck,
} from "lucide-react";

import Header from "../layouts/Header.jsx";
import Footer from "../layouts/Footer.jsx";

const serviceGroups = [
  {
    label: "BUSINESS LICENSING & COMPLIANCE",
    title: "Business Registrations",
    description:
      "Everything you need to establish, register and manage your business with confidence.",
    color: "#269B50",
    bg: "#EAF5EC",
    services: [
      {
        name: "Government Approvals",
        slug: "government-approvals",
        description:
          "Guidance and assistance with applicable government approvals, permissions and documentation.",
        icon: Landmark,
      },
      {
        name: "Company Registration",
        slug: "company-registration",
        description:
          "Professional assistance to help you understand and complete your business registration process.",
        icon: Building2,
      },
      {
        name: "GST Registration",
        slug: "gst-registration",
        description:
          "Get guidance with GST registration requirements, documentation and application assistance.",
        icon: FileCheck,
      },
      {
        name: "FSSAI License",
        slug: "fssai-license",
        description:
          "Assistance with food business licensing requirements and FSSAI application documentation.",
        icon: Utensils,
      },
      {
        name: "MCD License",
        slug: "mcd-license",
        description:
          "Guidance for applicable municipal licenses, permissions and related documentation.",
        icon: Building2,
      },
      {
        name: "DPCC Consent",
        slug: "dpcc-consent",
        description:
          "Understand applicable environmental consent requirements and the application process.",
        icon: Globe,
      },
      {
        name: "Excise License",
        slug: "excise-license",
        description:
          "Professional guidance with applicable excise licensing requirements and documentation.",
        icon: Flame,
      },
      {
        name: "MSME / Udyam Registration",
        slug: "msme-udyam-registration",
        description:
          "Assistance with Udyam registration and the information required for eligible businesses.",
        icon: Award,
      },
      {
        name: "Statutory Compliance",
        slug: "statutory-compliance",
        description:
          "Guidance on relevant business registrations, renewals and statutory requirements.",
        icon: ShieldCheck,
      },
    ],
  },
  {
    label: "DIGITAL & WEB SERVICES",
    title: "Digital Solutions",
    description:
      "Build your online presence, strengthen your brand and connect with more customers.",
    color: "#258BC7",
    bg: "#EAF3FA",
    services: [
      {
        name: "Website Development",
        slug: "website-development",
        description:
          "Professional, responsive websites designed around your business and customers.",
        icon: Monitor,
      },
      {
        name: "SEO Services",
        slug: "seo-services",
        description:
          "Improve your website's search engine foundations and online visibility.",
        icon: Search,
      },
      {
        name: "Google Business Profile Optimization",
        slug: "google-business-profile",
        description:
          "Present your business professionally on Google Search and Maps.",
        icon: MapPin,
      },
      {
        name: "Social Media Marketing",
        slug: "social-media-marketing",
        description:
          "Build a consistent social media presence with relevant content and marketing.",
        icon: Megaphone,
      },
      {
        name: "Digital Advertising",
        slug: "digital-advertising",
        description:
          "Reach potential customers through goal-focused digital advertising campaigns.",
        icon: Sparkles,
      },
      {
        name: "Branding",
        slug: "branding",
        description:
          "Create a recognisable brand identity and a consistent visual presence.",
        icon: Palette,
      },
    ],
  },
];

function ServiceCard({ service, color, bg, index }) {
  const Icon = service.icon;

  return (
    <Link
      to={`/services/${service.slug}`}
      className="group relative flex h-full flex-col overflow-hidden rounded-2xl border border-[#E5ECE6] bg-white p-6 transition-all duration-300 hover:-translate-y-2 hover:border-[#B9DCC0] hover:shadow-[0_20px_50px_-25px_rgba(31,73,42,0.2)] sm:p-7"
      style={{ animationDelay: `${index * 70}ms` }}
    >
      <div
        className="absolute right-0 top-0 h-28 w-28 rounded-bl-full opacity-0 transition-opacity duration-300 group-hover:opacity-100"
        style={{ background: bg }}
      />

      <div className="relative flex items-start justify-between">
        <div
          className="flex h-14 w-14 items-center justify-center rounded-2xl transition-transform duration-300 group-hover:scale-110"
          style={{ background: bg, color }}
        >
          <Icon size={26} strokeWidth={1.7} />
        </div>

        <span className="flex h-9 w-9 items-center justify-center rounded-full border border-[#E8EEE9] text-[#839087] transition-all duration-300 group-hover:border-[#269B50] group-hover:bg-[#269B50] group-hover:text-white">
          <ArrowUpRight size={18} />
        </span>
      </div>

      <div className="relative mt-7 flex flex-1 flex-col">
        <h3 className="text-lg font-bold leading-snug text-[#26392B] transition-colors group-hover:text-[#269B50]">
          {service.name}
        </h3>

        <p className="mt-3 flex-1 text-sm leading-7 text-[#7B887E]">
          {service.description}
        </p>

        <div className="mt-6 flex items-center gap-2 text-sm font-bold transition-all duration-300 group-hover:gap-3"
          style={{ color }}
        >
          Explore Service
          <ArrowRight size={16} />
        </div>
      </div>
    </Link>
  );
}

export default function ServicePage() {
  return (
    <div className="min-h-screen overflow-x-clip bg-[#F6FAF7]">
      

      <main>
        {/* PAGE HERO */}
        <section className="relative overflow-hidden bg-white">
          <div className="pointer-events-none absolute -right-32 -top-40 h-[450px] w-[450px] rounded-full bg-[#EAF5EC] blur-3xl" />
          <div className="pointer-events-none absolute -bottom-40 -left-28 h-[350px] w-[350px] rounded-full bg-[#F1F8F2] blur-3xl" />

          <div className="relative mx-auto max-w-7xl px-6 py-20 sm:px-10 lg:px-12 lg:py-28">
            <div className="mx-auto max-w-3xl text-center">
              <div className="inline-flex items-center gap-2 rounded-full border border-[#DCEBDD] bg-[#F3F9F3] px-4 py-2 text-[11px] font-bold uppercase tracking-[0.18em] text-[#269B50]">
                <ShieldCheck size={15} />
                What We Offer
              </div>

              <h1 className="mt-7 text-4xl font-bold leading-[1.12] tracking-tight text-[#17251B] sm:text-5xl lg:text-6xl">
                Services That Help
                <br className="hidden sm:block" />
                Your Business <span className="text-[#269B50]">Grow.</span>
              </h1>

              <p className="mx-auto mt-6 max-w-2xl text-base leading-8 text-[#758278] sm:text-lg">
                From business registrations and government approvals to digital
                solutions, we provide practical support to help your business
                move forward.
              </p>

              <div className="mt-9 flex flex-wrap justify-center gap-4">
                <a
                  href="#all-services"
                  className="inline-flex items-center gap-3 rounded-full bg-[#269B50] px-7 py-4 text-sm font-bold text-white shadow-lg shadow-[#269B50]/15 transition hover:-translate-y-1 hover:bg-[#1E8242]"
                >
                  Explore Services
                  <ArrowRight size={18} />
                </a>

                <Link
                  to="/#contact"
                  className="inline-flex items-center gap-2 rounded-full border border-[#DCE7DE] bg-white px-7 py-4 text-sm font-bold text-[#34483A] transition hover:border-[#269B50] hover:text-[#269B50]"
                >
                  Contact Us
                  <ArrowUpRight size={18} />
                </Link>
              </div>
            </div>
          </div>
        </section>

        {/* SERVICES */}
        <section
          id="all-services"
          className="mx-auto max-w-7xl px-6 py-20 sm:px-10 lg:px-12 lg:py-28"
        >
          <div className="mb-16 text-center">
            <p className="text-xs font-bold uppercase tracking-[0.2em] text-[#269B50]">
              Our Expertise
            </p>

            <h2 className="mt-4 text-3xl font-bold text-[#17251B] sm:text-4xl">
              Explore What We Do
            </h2>

            <p className="mx-auto mt-4 max-w-2xl text-sm leading-7 text-[#758278]">
              Discover our services and find the right support for your
              business requirements.
            </p>
          </div>

          <div className="space-y-20">
            {serviceGroups.map((group) => (
              <div key={group.label}>
                <div className="mb-9 flex flex-col justify-between gap-5 sm:flex-row sm:items-end">
                  <div>
                    <div
                      className="mb-4 inline-flex items-center gap-2 text-[11px] font-bold uppercase tracking-[0.17em]"
                      style={{ color: group.color }}
                    >
                      <span
                        className="h-2 w-2 rounded-full"
                        style={{ background: group.color }}
                      />
                      {group.label}
                    </div>

                    <h3 className="text-2xl font-bold text-[#17251B] sm:text-3xl">
                      {group.title}
                    </h3>

                    <p className="mt-3 max-w-xl text-sm leading-7 text-[#758278]">
                      {group.description}
                    </p>
                  </div>

                  <span className="text-sm font-semibold text-[#8A978D]">
                    {group.services.length} Services
                  </span>
                </div>

                <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
                  {group.services.map((service, index) => (
                    <ServiceCard
                      key={service.slug}
                      service={service}
                      color={group.color}
                      bg={group.bg}
                      index={index}
                    />
                  ))}
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* CTA */}
        <section className="px-6 pb-20 sm:px-10 lg:px-12 lg:pb-28">
          <div className="relative mx-auto max-w-7xl overflow-hidden rounded-[30px] bg-[#173D25] px-8 py-14 sm:px-12 lg:px-16 lg:py-16">
            <div className="pointer-events-none absolute -right-20 -top-32 h-80 w-80 rounded-full border-[45px] border-white/[0.04]" />

            <div className="relative flex flex-col items-start justify-between gap-9 lg:flex-row lg:items-center">
              <div>
                <p className="text-xs font-bold uppercase tracking-[0.2em] text-[#A8DDB4]">
                  Let's Work Together
                </p>

                <h2 className="mt-4 max-w-2xl text-3xl font-bold leading-tight text-white sm:text-4xl">
                  Not sure which service is right for you?
                </h2>

                <p className="mt-5 max-w-xl text-sm leading-7 text-[#D0E1D3]">
                  Tell us about your business requirements. Our team will help
                  you understand the next steps.
                </p>
              </div>

              <Link
                to="/#contact"
                className="group inline-flex shrink-0 items-center gap-3 rounded-full bg-white px-8 py-4 text-sm font-bold text-[#173D25] transition hover:-translate-y-1 hover:bg-[#EAF5EC]"
              >
                Talk to Our Team
                <ArrowUpRight
                  size={19}
                  className="transition group-hover:translate-x-1 group-hover:-translate-y-1"
                />
              </Link>
            </div>
          </div>
        </section>
      </main>

      
    </div>
  );
}
