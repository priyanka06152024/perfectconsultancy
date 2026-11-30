
import React from "react";
import {
  ArrowUpRight,
  ShieldCheck,
  Layers3,
  MessageCircle,
  TrendingUp,
} from "lucide-react";

const reasons = [
  {
    number: "01",
    title: "All Your Needs, One Place",
    description:
      "Business registrations, licenses, compliance and digital solutions, all connected through one consultancy.",
    icon: Layers3,
  },
  {
    number: "02",
    title: "Guidance You Can Trust",
    description:
      "Clear communication and practical guidance to help you understand every step of your business journey.",
    icon: ShieldCheck,
  },
  {
    number: "03",
    title: "Personalised Attention",
    description:
      "We understand your requirements before helping you find the right solutions for your business.",
    icon: MessageCircle,
  },
  {
    number: "04",
    title: "Support As You Grow",
    description:
      "From getting started to managing ongoing requirements, we're here as your business evolves.",
    icon: TrendingUp,
  },
];

export default function WhyChooseUs() {
  return (
    <section className="bg-white py-24 lg:py-32">
      <div className="mx-auto max-w-[1400px] px-6 lg:px-14">

        <header className="mb-14">
          <p className="mb-5 text-xs font-bold uppercase tracking-[0.2em] text-[#269B50]">
            The Perfect Advantage / Why Choose Us
          </p>
          <h2 className="max-w-5xl text-5xl font-semibold leading-[1.08] tracking-[-0.055em] text-[#192B23] sm:text-6xl lg:text-7xl">
            The right people.
            <br />
            <span className="text-[#269B50]">The right direction.</span>
          </h2>
        </header>

        <div className="grid gap-5 lg:grid-cols-12">

          {/* Image panel */}
          <div className="group relative min-h-[420px] overflow-hidden rounded-[8px] bg-[#192B23] lg:col-span-7">
            <img
              src=""
              alt="Modern professional business workspace"
              className="absolute inset-0 h-full w-full object-cover opacity-80 transition-transform duration-1000 group-hover:scale-105"
            />

            <div className="absolute inset-0 bg-gradient-to-t from-[#14271D]/95 via-transparent to-black/10" />

            <div className="absolute left-8 top-8">
              <span className="rounded-full border border-white/40 px-4 py-2 text-[10px] font-semibold uppercase tracking-[0.18em] text-white backdrop-blur-md">
                Your Business, Our Priority
              </span>
            </div>

            <div className="absolute bottom-9 left-8 right-8 sm:bottom-12 sm:left-12">
              <p className="mb-4 text-sm text-white/70">
                More than paperwork. More than services.
              </p>
              <h3 className="max-w-xl text-4xl font-semibold leading-tight tracking-tight text-white sm:text-5xl">
                We make the business journey easier to navigate.
              </h3>
            </div>
          </div>

          {/* Right statement */}
          <div className="flex flex-col justify-between rounded-[8px] bg-[#F6FAF7] p-8 sm:p-10 lg:col-span-5">
            <p className="text-xs font-bold uppercase tracking-[0.18em] text-[#269B50]">
              Our Approach
            </p>

            <div className="py-12">
              <h3 className="text-3xl font-semibold leading-[1.2] tracking-tight text-[#192B23] sm:text-4xl">
                Your focus should be on building your business.
              </h3>

              <p className="mt-7 text-[15px] leading-8 text-[#192B23]/65">
                Understanding government procedures, arranging registrations
                and managing business requirements can take time.
                We bring these services together so you can focus on
                developing your ideas and moving forward.
              </p>
            </div>

            <a
              href="/contact-us"
              className="flex items-center justify-between border-t border-[#192B23]/15 pt-6 text-sm font-semibold text-[#269B50] transition-colors hover:text-[#192B23]"
            >
              Get to know us
              <ArrowUpRight size={21} />
            </a>
          </div>

          {/* Four reasons */}
          {reasons.map((reason) => {
            const Icon = reason.icon;

            return (
              <article
                key={reason.number}
                className="group border border-[#192B23]/10 bg-white p-7 transition-all duration-300 hover:-translate-y-1 hover:border-[#269B50]/40 hover:shadow-[0_15px_40px_rgba(25,43,35,0.06)] sm:p-8 lg:col-span-3"
              >
                <div className="mb-12 flex items-center justify-between">
                  <span className="text-sm font-semibold text-[#269B50]">
                    {reason.number}
                  </span>
                  <Icon
                    size={23}
                    strokeWidth={1.5}
                    className="text-[#269B50] transition-transform duration-300 group-hover:scale-110"
                  />
                </div>

                <h3 className="text-xl font-semibold leading-snug text-[#192B23]">
                  {reason.title}
                </h3>

                <p className="mt-4 text-sm leading-7 text-[#192B23]/60">
                  {reason.description}
                </p>
              </article>
            );
          })}

        </div>

        {/* Closing statement */}
        <footer className="mt-16 flex flex-col justify-between gap-6 border-t border-[#192B23]/15 pt-8 sm:flex-row sm:items-center">
          <p className="max-w-xl text-xl font-medium leading-relaxed text-[#192B23] sm:text-2xl">
            Good business decisions begin with the right support.
          </p>

          <a
            href="/contact-us"
            className="inline-flex items-center gap-3 self-start rounded-full bg-[#269B50] px-7 py-4 text-sm font-semibold text-white transition-all hover:bg-[#192B23] sm:self-auto"
          >
            Let's Get Started
            <ArrowUpRight size={18} />
          </a>
        </footer>

      </div>
    </section>
  );
}
