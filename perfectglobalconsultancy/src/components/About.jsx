
import {
  ArrowUpRight,
  ShieldCheck,
  MonitorSmartphone,
  Building2,
  FileCheck2,
} from "lucide-react";

const services = [
  {
    title: "Business & Compliance",
    description:
      "Company registration, GST, FSSAI, trade licenses, government approvals and statutory compliance.",
    icon: FileCheck2,
    color: "text-[#269B50]",
    bg: "bg-[#269B50]/10",
  },
  {
    title: "Digital & IT Solutions",
    description:
      "Website development, software, mobile apps, branding, SEO and digital marketing.",
    icon: MonitorSmartphone,
    color: "text-[#258BC7]",
    bg: "bg-[#258BC7]/10",
  },
];

export default function AboutSection() {
  return (
    <section
      id="about"
      className="relative isolate overflow-hidden bg-[#F6FAF7] py-24 lg:py-32"
    >
      {/* Background decoration */}
      <div className="pointer-events-none absolute -right-40 top-10 -z-10 h-[450px] w-[450px] rounded-full border border-[#269B50]/10" />
      <div className="pointer-events-none absolute -right-24 top-24 -z-10 h-[300px] w-[300px] rounded-full border border-[#269B50]/10" />
      <div className="pointer-events-none absolute -left-32 bottom-0 -z-10 h-80 w-80 rounded-full bg-[#269B50]/[0.04] blur-3xl" />

      <div className="mx-auto max-w-7xl px-6 lg:px-10">

        {/* Section Heading */}
        <div className="mb-16 flex flex-col gap-6 md:flex-row md:items-end md:justify-between">
          <div className="animate-[fadeUp_0.7s_ease-out_both]">
            <div className="mb-5 flex items-center gap-3">
              <span className="h-[2px] w-10 bg-[#269B50]" />
              <span className="text-xs font-bold uppercase tracking-[0.22em] text-[#269B50]">
                About Perfect Global Consultancy
              </span>
            </div>

            <h2 className="max-w-3xl text-4xl font-bold leading-[1.12] tracking-tight text-[#192B23] sm:text-5xl lg:text-6xl">
              Building Businesses.
              <br />
              <span className="relative inline-block text-[#269B50]">
                Simplifying Growth.
                <span className="absolute -bottom-2 left-0 h-[3px] w-1/3 rounded-full bg-[#269B50]/30" />
              </span>
            </h2>
          </div>

          <p className="max-w-sm animate-[fadeUp_0.9s_ease-out_both] text-sm leading-7 text-[#192B23]/60">
            Your trusted partner for business registration, licensing,
            compliance and digital solutions.
          </p>
        </div>

        {/* Main Content */}
        <div className="grid items-stretch gap-7 lg:grid-cols-2">

          {/* Company Story */}
          <div className="group flex animate-[fadeUp_0.8s_ease-out_both] flex-col justify-between rounded-[28px] border border-[#192B23]/[0.05] bg-white p-8 shadow-[0_10px_40px_rgba(25,43,35,0.035)] transition-all duration-500 hover:-translate-y-1 hover:shadow-[0_24px_60px_rgba(25,43,35,0.08)] sm:p-10 lg:p-12">

            <div>
              <div className="mb-7 flex h-14 w-14 items-center justify-center rounded-2xl bg-[#269B50]/10 text-[#269B50] transition-all duration-500 group-hover:rotate-[-5deg] group-hover:bg-[#269B50] group-hover:text-white">
                <Building2 size={27} />
              </div>

              <p className="text-xl font-semibold leading-relaxed text-[#192B23] sm:text-2xl">
                Your business deserves a perfect start.
              </p>

              <p className="mt-6 text-[15px] leading-8 text-[#192B23]/65">
                At <strong className="text-[#192B23]">
                  Perfect Global Consultancy
                </strong>, we make starting, managing, and growing a
                business simpler. Based in Karol Bagh, New Delhi, we
                work with startups, entrepreneurs, small businesses,
                and growing enterprises.
              </p>

              <p className="mt-5 text-[15px] leading-8 text-[#192B23]/65">
                From GST, FSSAI, MSME, and Trade License registrations
                to website development, branding, SEO, and digital
                marketing, we bring the services your business needs
                under one roof.
              </p>

              <p className="mt-5 text-[15px] leading-8 text-[#192B23]/65">
                We believe business owners should spend less time
                dealing with paperwork and more time building their
                vision. That's why we focus on simplifying complex
                processes through practical guidance, reliable
                support, and solutions tailored to your business.
              </p>
            </div>

            <div className="mt-10 border-t border-[#192B23]/10 pt-7">
              <p className="text-lg font-bold leading-relaxed text-[#192B23]">
                Your ideas deserve the right foundation.
                <span className="text-[#269B50]">
                  {" "}We're here to help you build it.
                </span>
              </p>
            </div>
          </div>

          {/* Right Column */}
          <div className="flex animate-[fadeUp_1s_ease-out_both] flex-col gap-5">

            {/* Image */}
            <div className="group relative min-h-[300px] overflow-hidden rounded-[28px] bg-[#192B23] shadow-lg">

              {/* Unsplash Image */}
              <img
                src="https://images.unsplash.com/photo-1556761175-b413da4baf72?auto=format&fit=crop&w=1400&q=85"
                alt="Business professionals collaborating in a modern office"
                loading="lazy"
                className="absolute inset-0 h-full w-full object-cover transition-transform duration-700 group-hover:scale-105"
              />

              {/* Dark Gradient Overlay */}
              <div className="absolute inset-0 bg-gradient-to-t from-[#192B23]/95 via-[#192B23]/20 to-transparent" />

              <div className="absolute left-7 top-7 flex items-center gap-2 rounded-full border border-white/20 bg-white/10 px-4 py-2 text-[10px] font-bold uppercase tracking-widest text-white backdrop-blur-md">
                <span className="h-2 w-2 animate-pulse rounded-full bg-[#65CB87]" />
                Business Made Simpler
              </div>

              <div className="absolute bottom-7 left-7 right-7">
                <span className="mb-3 inline-block rounded-full bg-[#269B50] px-4 py-2 text-[10px] font-bold uppercase tracking-widest text-white">
                  Our Philosophy
                </span>
                <h3 className="max-w-md text-3xl font-bold leading-tight text-white sm:text-4xl">
                  More Than Consultancy.
                  <br />
                  Your Partner in Progress.
                </h3>
              </div>
            </div>

            {/* Service Categories */}
            <div className="rounded-[24px] border border-[#269B50]/15 bg-white p-6 shadow-[0_10px_40px_rgba(25,43,35,0.03)] sm:p-8">
              <div className="mb-6 flex items-center justify-between">
                <div>
                  <span className="text-xs font-bold uppercase tracking-widest text-[#269B50]">
                    What We Do
                  </span>
                  <h3 className="mt-2 text-xl font-bold text-[#192B23]">
                    Two Pillars. One Partner.
                  </h3>
                </div>
                <ShieldCheck
                  className="text-[#269B50]"
                  size={30}
                />
              </div>

              <div className="space-y-3">
                {services.map((service) => {
                  const Icon = service.icon;

                  return (
                    <div
                      key={service.title}
                      className="group flex gap-4 rounded-2xl bg-[#F6FAF7] p-5 transition-all duration-300 hover:translate-x-1 hover:bg-[#EDF6EF] hover:shadow-sm"
                    >
                      <div className={`flex h-12 w-12 shrink-0 items-center justify-center rounded-xl ${service.bg} ${service.color} transition-transform duration-300 group-hover:scale-110`}>
                        <Icon size={24} />
                      </div>

                      <div className="flex-1">
                        <h4 className="font-bold text-[#192B23]">
                          {service.title}
                        </h4>
                        <p className="mt-2 text-sm leading-6 text-[#192B23]/60">
                          {service.description}
                        </p>
                      </div>

                      <ArrowUpRight
                        size={18}
                        className="shrink-0 text-[#269B50]/40 transition-all duration-300 group-hover:-translate-y-1 group-hover:translate-x-1 group-hover:text-[#269B50]"
                      />
                    </div>
                  );
                })}
              </div>
            </div>
          </div>
        </div>

        {/* Bottom CTA */}
        <div className="group relative mt-8 overflow-hidden rounded-[26px] bg-[#192B23] p-8 sm:p-10">
          <div className="pointer-events-none absolute -right-10 -top-32 h-72 w-72 rounded-full border border-white/10 transition-transform duration-700 group-hover:scale-125" />
          <div className="pointer-events-none absolute -right-2 -top-24 h-52 w-52 rounded-full border border-white/10" />

          <div className="relative flex flex-col items-start justify-between gap-7 sm:flex-row sm:items-center">
            <div>
              <p className="flex items-center gap-2 text-xs font-bold uppercase tracking-[0.2em] text-[#65CB87]">
                <span className="h-2 w-2 rounded-full bg-[#65CB87]" />
                Let's Build Something Great
              </p>

              <h3 className="mt-3 text-2xl font-bold text-white sm:text-3xl">
                Ready to take your business forward?
              </h3>

              <p className="mt-2 text-sm text-white/55">
                Let's make your next business move simpler.
              </p>
            </div>

            <a
              href="#contact"
              className="group/btn inline-flex shrink-0 items-center gap-3 rounded-xl bg-[#269B50] px-7 py-4 text-sm font-semibold text-white shadow-lg shadow-[#269B50]/20 transition-all duration-300 hover:-translate-y-1 hover:bg-[#208442] hover:shadow-xl"
            >
              Talk to Our Team
              <ArrowUpRight
                size={19}
                className="transition-transform duration-300 group-hover/btn:-translate-y-1 group-hover/btn:translate-x-1"
              />
            </a>
          </div>
        </div>

      </div>

      {/* Animation styles */}
      <style>{`
        @keyframes fadeUp {
          from {
            opacity: 0;
            transform: translateY(25px);
          }
          to {
            opacity: 1;
            transform: translateY(0);
          }
        }

        @media (prefers-reduced-motion: reduce) {
          *, *::before, *::after {
            animation-duration: 0.01ms !important;
            transition-duration: 0.01ms !important;
          }
        }
      `}</style>
    </section>
  );
}
