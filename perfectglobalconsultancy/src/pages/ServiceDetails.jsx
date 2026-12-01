
import { Link, useParams } from "react-router-dom";
import {
  ArrowLeft,
  ArrowRight,
  ArrowUpRight,
  CheckCircle2,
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

const services = [
  {
    slug: "government-approvals",
    name: "Government Approvals",
    category: "Business Licensing & Compliance",
    icon: Landmark,
    intro:
      "Get professional assistance with the government approvals and permissions your business may need to operate smoothly.",
    description:
      "We help businesses understand applicable approval requirements, prepare documentation and navigate registration and licensing processes.",
    points: [
      "Guidance on applicable government permissions",
      "Documentation and application assistance",
      "Support with department-related processes",
      "Assistance with follow-ups and compliance requirements",
    ],
    benefits: ["Clear process guidance", "Documentation support", "Professional assistance"],
  },
  {
    slug: "company-registration",
    name: "Company Registration",
    category: "Business Licensing & Compliance",
    icon: Building2,
    intro:
      "Start your business with the right registration structure and professional documentation support.",
    description:
      "Get assistance in understanding business registration requirements and preparing the documents needed for the registration process.",
    points: [
      "Business structure guidance",
      "Documentation assistance",
      "Registration application support",
      "Guidance on post-registration requirements",
    ],
    benefits: ["Structured process", "Documentation guidance", "Startup support"],
  },
  {
    slug: "gst-registration",
    name: "GST Registration",
    category: "Business Licensing & Compliance",
    icon: FileCheck,
    intro:
      "Get assistance with GST registration documentation and the application process for your business.",
    description:
      "We help you understand the GST registration process, organise the required information and proceed with the application.",
    points: [
      "GST registration guidance",
      "Document checklist and preparation",
      "Application assistance",
      "Guidance on basic GST compliance requirements",
    ],
    benefits: ["Application support", "Document guidance", "Compliance awareness"],
  },
  {
    slug: "fssai-license",
    name: "FSSAI License",
    category: "Business Licensing & Compliance",
    icon: Utensils,
    intro:
      "Get assistance with food business licensing requirements and FSSAI application documentation.",
    description:
      "Whether you operate a restaurant, food outlet or food-related business, we help you understand the applicable FSSAI licensing process.",
    points: [
      "License category guidance",
      "Required document checklist",
      "Application preparation assistance",
      "Renewal and compliance guidance",
    ],
    benefits: ["Food business guidance", "Application assistance", "Documentation support"],
  },
  {
    slug: "mcd-license",
    name: "MCD License",
    category: "Business Licensing & Compliance",
    icon: Building2,
    intro:
      "Get guidance and documentation assistance for applicable MCD licenses and permissions.",
    description:
      "We assist businesses in understanding relevant municipal licensing requirements and navigating the application process.",
    points: [
      "Applicable license guidance",
      "Document preparation assistance",
      "Application process support",
      "Renewal and follow-up guidance",
    ],
    benefits: ["Municipal process guidance", "Documentation help", "Application support"],
  },
  {
    slug: "dpcc-consent",
    name: "DPCC Consent",
    category: "Business Licensing & Compliance",
    icon: Globe,
    intro:
      "Get assistance in understanding DPCC consent requirements applicable to your business activity.",
    description:
      "We help businesses understand the relevant consent process and organise the information and documents required for their application.",
    points: [
      "Consent requirement guidance",
      "Documentation checklist",
      "Application assistance",
      "Guidance on applicable renewal requirements",
    ],
    benefits: ["Process clarity", "Documentation support", "Application guidance"],
  },
  {
    slug: "excise-license",
    name: "Excise License",
    category: "Business Licensing & Compliance",
    icon: Flame,
    intro:
      "Get professional guidance for applicable excise licensing requirements and documentation.",
    description:
      "We assist businesses in understanding the relevant licensing process, documentation and application requirements.",
    points: [
      "Applicable license guidance",
      "Documentation assistance",
      "Application process support",
      "Guidance on renewals and related requirements",
    ],
    benefits: ["Licensing guidance", "Document support", "Process assistance"],
  },
  {
    slug: "msme-udyam-registration",
    name: "MSME / Udyam Registration",
    category: "Business Licensing & Compliance",
    icon: Award,
    intro:
      "Get assistance with Udyam registration and understand the information required for your MSME registration.",
    description:
      "We help eligible businesses understand the Udyam registration process and provide assistance with the required details.",
    points: [
      "Udyam registration guidance",
      "Information and document checklist",
      "Application assistance",
      "Guidance on registration details",
    ],
    benefits: ["Simple guidance", "Registration assistance", "Business support"],
  },
  {
    slug: "statutory-compliance",
    name: "Statutory Compliance",
    category: "Business Licensing & Compliance",
    icon: ShieldCheck,
    intro:
      "Stay informed about the registrations, renewals and statutory requirements relevant to your business.",
    description:
      "We help businesses identify applicable compliance requirements and organise the documentation and processes needed to address them.",
    points: [
      "Compliance requirement guidance",
      "Registration and renewal assistance",
      "Documentation organisation",
      "Process and deadline awareness",
    ],
    benefits: ["Better organisation", "Compliance awareness", "Ongoing guidance"],
  },
  {
    slug: "website-development",
    name: "Website Development",
    category: "Digital & Web Services",
    icon: Monitor,
    intro:
      "Build a professional online presence with a website designed around your business and customers.",
    description:
      "We create business-focused websites that communicate your services clearly and make it easier for customers to connect with you.",
    points: [
      "Business website design and development",
      "Responsive mobile-friendly layouts",
      "Service and contact page setup",
      "Performance and basic SEO considerations",
    ],
    benefits: ["Professional presence", "Responsive design", "Customer-friendly experience"],
  },
  {
    slug: "seo-services",
    name: "SEO Services",
    category: "Digital & Web Services",
    icon: Search,
    intro:
      "Improve your website's search visibility with a structured search engine optimisation approach.",
    description:
      "We help strengthen your website's search foundations through relevant content, technical improvements and on-page optimisation.",
    points: [
      "Website SEO review",
      "Keyword and content guidance",
      "On-page SEO improvements",
      "Technical SEO recommendations",
    ],
    benefits: ["Improved SEO foundations", "Relevant content", "Search visibility support"],
  },
  {
    slug: "google-business-profile",
    name: "Google Business Profile Optimization",
    category: "Digital & Web Services",
    icon: MapPin,
    intro:
      "Present your business professionally on Google and make it easier for nearby customers to discover you.",
    description:
      "We assist with Google Business Profile setup and optimisation so your business information is clear, accurate and useful to customers.",
    points: [
      "Profile setup and information review",
      "Business category and service updates",
      "Photos and business details guidance",
      "Profile optimisation recommendations",
    ],
    benefits: ["Better business presentation", "Accurate information", "Local visibility support"],
  },
  {
    slug: "social-media-marketing",
    name: "Social Media Marketing",
    category: "Digital & Web Services",
    icon: Megaphone,
    intro:
      "Build a consistent social media presence and communicate your brand with the right audience.",
    description:
      "We help businesses plan and improve their social media presence with content direction and platform-focused marketing support.",
    points: [
      "Social media profile guidance",
      "Content planning assistance",
      "Creative and campaign direction",
      "Brand consistency support",
    ],
    benefits: ["Consistent presence", "Content direction", "Brand awareness support"],
  },
  {
    slug: "digital-advertising",
    name: "Digital Advertising",
    category: "Digital & Web Services",
    icon: Sparkles,
    intro:
      "Reach potential customers through digital advertising campaigns aligned with your business goals.",
    description:
      "We help businesses plan digital advertising activity, define campaign objectives and improve how their offers are presented online.",
    points: [
      "Campaign planning assistance",
      "Audience and objective guidance",
      "Ad creative direction",
      "Campaign performance review guidance",
    ],
    benefits: ["Goal-focused planning", "Audience guidance", "Campaign support"],
  },
  {
    slug: "branding",
    name: "Branding",
    category: "Digital & Web Services",
    icon: Palette,
    intro:
      "Create a recognisable and consistent brand identity that communicates what your business stands for.",
    description:
      "We help businesses build a consistent visual and communication style across their digital presence and marketing materials.",
    points: [
      "Brand identity direction",
      "Visual style guidance",
      "Brand communication support",
      "Consistency across digital platforms",
    ],
    benefits: ["Consistent identity", "Clear communication", "Professional presentation"],
  },
];

// Also supports the earlier Hero service URL slugs.
const slugAliases = {
  "dpcc-license": "dpcc-consent",
  "google-business-profile-optimization": "google-business-profile",
  "msme-udyam": "msme-udyam-registration",
};

export default function ServiceDetails() {
  const { slug } = useParams();
  const actualSlug = slugAliases[slug] || slug;
  const service = services.find((item) => item.slug === actualSlug);

  if (!service) {
    return (
      <>
        
        <main className="flex min-h-[65vh] items-center justify-center bg-[#F6FAF7] px-6 py-20">
          <div className="text-center">
            <p className="mb-3 text-sm font-semibold uppercase tracking-[0.2em] text-[#269B50]">
              Service not found
            </p>
            <h1 className="mb-6 text-3xl font-bold text-[#17251B]">
              This service page is unavailable.
            </h1>
            <Link
              to="/"
              className="inline-flex items-center gap-2 rounded-full bg-[#269B50] px-6 py-3 font-semibold text-white transition hover:bg-[#1E8242]"
            >
              <ArrowLeft size={18} /> Back to Home
            </Link>
          </div>
        </main>
        
      </>
    );
  }

  const Icon = service.icon;

  return (
    <div className="min-h-screen overflow-x-clip bg-[#F6FAF7]">
      

      <main>
        {/* Hero */}
        <section className="relative overflow-hidden border-b border-[#E5EEE7] bg-white">
          <div className="pointer-events-none absolute -right-24 -top-24 h-80 w-80 rounded-full bg-[#EAF5EC] blur-3xl" />
          <div className="pointer-events-none absolute -bottom-28 -left-20 h-72 w-72 rounded-full bg-[#F0F7F1] blur-3xl" />

          <div className="relative mx-auto max-w-7xl px-6 py-16 sm:px-10 sm:py-24 lg:px-12">
            <Link
              to="/"
              className="mb-12 inline-flex items-center gap-2 text-sm font-semibold text-[#56705D] transition hover:text-[#269B50]"
            >
              <ArrowLeft size={17} />
              Back to Home
            </Link>

            <div className="grid items-center gap-12 lg:grid-cols-[1.15fr_0.85fr]">
              <div>
                <div className="mb-6 inline-flex items-center gap-2 rounded-full border border-[#DCEBDD] bg-[#F3F9F3] px-4 py-2 text-xs font-bold uppercase tracking-[0.15em] text-[#269B50]">
                  <ShieldCheck size={15} />
                  {service.category}
                </div>

                <h1 className="max-w-3xl text-4xl font-bold leading-[1.12] tracking-tight text-[#17251B] sm:text-5xl lg:text-6xl">
                  {service.name}
                  <span className="text-[#269B50]">.</span>
                </h1>

                <p className="mt-6 max-w-2xl text-base leading-8 text-[#68766B] sm:text-lg">
                  {service.intro}
                </p>

                <div className="mt-9 flex flex-wrap gap-4">
                  <Link
                    to="/#contact"
                    className="inline-flex items-center gap-3 rounded-full bg-[#269B50] px-7 py-4 text-sm font-bold text-white shadow-lg shadow-[#269B50]/15 transition hover:-translate-y-1 hover:bg-[#1E8242]"
                  >
                    Discuss Your Requirements
                    <ArrowUpRight size={18} />
                  </Link>

                  <Link
                    to="/#services"
                    className="inline-flex items-center gap-2 rounded-full border border-[#DCE7DE] bg-white px-7 py-4 text-sm font-bold text-[#26392B] transition hover:border-[#269B50] hover:text-[#269B50]"
                  >
                    Explore Services
                    <ArrowRight size={17} />
                  </Link>
                </div>
              </div>

              <div className="relative mx-auto w-full max-w-md">
                <div className="absolute inset-5 rounded-[2rem] bg-[#DDEEE0] rotate-6" />
                <div className="relative rounded-[2rem] border border-[#E5EEE7] bg-white p-8 shadow-[0_25px_80px_-35px_rgba(31,73,42,0.25)] sm:p-10">
                  <div className="flex h-20 w-20 items-center justify-center rounded-2xl bg-[#EAF5EC] text-[#269B50]">
                    <Icon size={39} strokeWidth={1.6} />
                  </div>

                  <p className="mt-9 text-xs font-bold uppercase tracking-[0.2em] text-[#269B50]">
                    Perfect Consultancy
                  </p>
                  <h2 className="mt-3 text-2xl font-bold text-[#17251B]">
                    Professional support for your business.
                  </h2>
                  <p className="mt-3 text-sm leading-7 text-[#718075]">
                    Get clear guidance, organised documentation and assistance throughout the process.
                  </p>

                  <div className="mt-8 flex items-center gap-3 border-t border-[#EDF2EE] pt-6">
                    <div className="flex h-10 w-10 items-center justify-center rounded-full bg-[#EAF5EC] text-[#269B50]">
                      <ClipboardCheck size={19} />
                    </div>
                    <div>
                      <p className="text-sm font-bold text-[#26392B]">Dedicated Assistance</p>
                      <p className="mt-1 text-xs text-[#819087]">Guidance at every step</p>
                    </div>
                    <CheckCircle2 className="ml-auto text-[#269B50]" size={21} />
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Service information */}
        <section className="mx-auto grid max-w-7xl gap-10 px-6 py-20 sm:px-10 lg:grid-cols-[1fr_0.72fr] lg:px-12 lg:py-24">
          <div>
            <p className="text-xs font-bold uppercase tracking-[0.2em] text-[#269B50]">
              About This Service
            </p>
            <h2 className="mt-4 max-w-2xl text-3xl font-bold leading-tight text-[#17251B] sm:text-4xl">
              The right support to move your business forward.
            </h2>
            <p className="mt-6 max-w-2xl text-base leading-8 text-[#68766B]">
              {service.description}
            </p>

            <div className="mt-10">
              <h3 className="text-xl font-bold text-[#17251B]">
                What We Help You With
              </h3>

              <div className="mt-6 grid gap-4 sm:grid-cols-2">
                {service.points.map((point) => (
                  <div
                    key={point}
                    className="flex items-start gap-3 rounded-2xl border border-[#E4EDE5] bg-white p-5 transition hover:-translate-y-1 hover:shadow-lg hover:shadow-[#1C4B2A]/5"
                  >
                    <CheckCircle2
                      className="mt-0.5 shrink-0 text-[#269B50]"
                      size={19}
                    />
                    <p className="text-sm font-medium leading-6 text-[#405347]">
                      {point}
                    </p>
                  </div>
                ))}
              </div>
            </div>
          </div>

          <aside className="h-fit rounded-[2rem] border border-[#E1EBE2] bg-white p-7 shadow-[0_20px_60px_-40px_rgba(31,73,42,0.3)] sm:p-9">
            <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-[#EAF5EC] text-[#269B50]">
              <ShieldCheck size={24} />
            </div>

            <h3 className="mt-6 text-2xl font-bold text-[#17251B]">
              Why Choose Us?
            </h3>
            <p className="mt-3 text-sm leading-7 text-[#718075]">
              We focus on making the process easier to understand and manage, with practical support based on your requirements.
            </p>

            <div className="mt-7 space-y-5">
              {service.benefits.map((benefit) => (
                <div key={benefit} className="flex items-center gap-3">
                  <CheckCircle2 size={18} className="shrink-0 text-[#269B50]" />
                  <span className="text-sm font-semibold text-[#405347]">
                    {benefit}
                  </span>
                </div>
              ))}
            </div>

            <div className="mt-9 rounded-2xl bg-[#F1F8F2] p-5">
              <p className="text-sm font-bold text-[#26392B]">
                Need help with this service?
              </p>
              <p className="mt-2 text-xs leading-6 text-[#718075]">
                Tell us about your requirements and our team can guide you on the next steps.
              </p>
              <Link
                to="/#contact"
                className="mt-5 inline-flex items-center gap-2 text-sm font-bold text-[#269B50] transition hover:gap-3"
              >
                Contact Our Team <ArrowRight size={17} />
              </Link>
            </div>
          </aside>
        </section>

        {/* Bottom CTA */}
        <section className="px-6 pb-20 sm:px-10 lg:px-12">
          <div className="mx-auto flex max-w-7xl flex-col items-start justify-between gap-8 rounded-[2rem] bg-[#173D25] px-8 py-12 sm:px-12 lg:flex-row lg:items-center">
            <div>
              <p className="text-xs font-bold uppercase tracking-[0.2em] text-[#A8DDB4]">
                Let's Get Started
              </p>
              <h2 className="mt-4 max-w-2xl text-3xl font-bold leading-tight text-white sm:text-4xl">
                Have a requirement? Let's make it happen.
              </h2>
              <p className="mt-4 max-w-xl text-sm leading-7 text-[#D0E1D3]">
                Connect with Perfect Consultancy to discuss your business needs.
              </p>
            </div>

            <Link
              to="/#contact"
              className="inline-flex shrink-0 items-center gap-3 rounded-full bg-white px-7 py-4 text-sm font-bold text-[#173D25] transition hover:-translate-y-1 hover:bg-[#EAF5EC]"
            >
              Get in Touch <ArrowUpRight size={18} />
            </Link>
          </div>
        </section>
      </main>

      
    </div>
  );
}
