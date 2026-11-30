
import React, { useState } from "react";
import {
  ArrowUpRight,
  ArrowRight,
  ShieldCheck,
  Building2,
  FileCheck2,
  ReceiptText,
  Utensils,
  CheckCircle2,
  Sparkles,
  Menu,
  X,
  ClipboardCheck,
  HeartPulse,
  Store,
} from "lucide-react";

const services = [
  { name: "Company Registration", icon: Building2, color: "bg-green-50 text-green-600" },
  { name: "GST Registration", icon: ReceiptText, color: "bg-blue-50 text-blue-600" },
  { name: "Trade License", icon: FileCheck2, color: "bg-purple-50 text-purple-600" },
  { name: "FSSAI License", icon: Utensils, color: "bg-orange-50 text-orange-600" },
];

export default function Hero() {
  const [menuOpen, setMenuOpen] = useState(false);

  return (
    <main className="relative min-h-screen overflow-hidden bg-white text-[#192B23]">

      {/* Background Decorations */}
      <div className="pointer-events-none absolute -right-40 top-20 h-[550px] w-[550px] rounded-full bg-green-100/40 blur-[100px]" />
      <div className="pointer-events-none absolute -left-40 bottom-0 h-[400px] w-[400px] rounded-full bg-blue-100/40 blur-[100px]" />


      {/* Hero Section */}
      <section className="relative z-10 mx-auto grid max-w-[1320px] items-center gap-16 px-6 pb-20 pt-12 lg:grid-cols-2 lg:px-12 lg:pb-28 lg:pt-16">

        {/* LEFT CONTENT */}
        <div className="max-w-2xl">

          {/* Badge */}
          <div className="mb-7 inline-flex items-center gap-3 rounded-full border border-green-100 bg-green-50/80 px-4 py-2">
            <span className="h-2 w-2 rounded-full bg-green-500 shadow-[0_0_0_4px_rgba(34,197,94,0.12)]" />
            <span className="text-[10px] font-extrabold tracking-[1.5px] text-green-700">
              BUSINESS REGISTRATION & COMPLIANCE
            </span>
          </div>

          {/* Heading */}
          <h1 className="font-sans text-[48px] font-extrabold leading-[1.12] tracking-[-2.8px] text-[#192B23] sm:text-6xl lg:text-[72px]">
            Your Business
            <br />
            Deserves a
            <br />
            <span className="bg-gradient-to-r from-green-600 to-blue-500 bg-clip-text text-transparent">
              Perfect Start.
            </span>
          </h1>

          {/* Description */}
          <p className="mt-7 max-w-lg text-[15px] leading-8 text-gray-500 sm:text-base">
            From business registration to licenses and legal compliance,
            we handle the paperwork so you can focus on building
            something great.
          </p>

          {/* Buttons */}
          <div className="mt-9 flex flex-wrap items-center gap-4">

            <a
              href="#contact"
              className="group flex items-center gap-3 rounded-lg bg-green-600 px-7 py-4 text-sm font-bold text-white shadow-xl shadow-green-600/20 transition duration-300 hover:-translate-y-1 hover:bg-green-700"
            >
              Get Started
              <ArrowUpRight
                size={19}
                className="transition group-hover:translate-x-1 group-hover:-translate-y-1"
              />
            </a>

            <a
              href="#services"
              className="flex items-center gap-3 rounded-lg border border-gray-200 bg-white px-7 py-4 text-sm font-bold text-gray-700 transition hover:border-green-500 hover:text-green-600"
            >
              Explore Services
              <ArrowRight size={18} />
            </a>

          </div>

          {/* Trust Section */}
          <div className="mt-12 flex items-center gap-4">
            <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-green-50 text-green-600">
              <ShieldCheck size={25} />
            </div>

            <div>
              <h4 className="text-sm font-bold text-gray-800">
                Business compliance made simple
              </h4>
              <p className="mt-1 text-xs text-gray-400">
                Professional guidance at every step.
              </p>
            </div>
          </div>
        </div>

        {/* RIGHT VISUAL */}
        <div className="relative mx-auto flex min-h-[530px] w-full max-w-[550px] items-center justify-center">

          {/* Decorative Circles */}
          <div className="absolute h-[390px] w-[390px] rounded-full bg-gradient-to-br from-green-100 via-green-50 to-blue-100 blur-2xl" />

          <div className="absolute h-[440px] w-[440px] rounded-full border border-green-200/60" />

          <div className="absolute h-[520px] w-[520px] rounded-full border border-blue-100/70" />

          {/* Decorative Dots */}
          <div className="absolute left-8 top-20 h-3 w-3 rounded-full bg-green-500" />
          <div className="absolute bottom-20 right-12 h-4 w-4 rounded-full bg-blue-500" />

          {/* Main Card */}
          <div className="relative z-10 w-full max-w-[390px] rounded-[24px] border border-white bg-white/95 p-6 shadow-[0_25px_80px_rgba(30,80,45,0.13)] backdrop-blur-xl transition duration-500 hover:-translate-y-2">

            {/* Card Header */}
            <div className="mb-7 flex items-start justify-between">
              <div>
                <p className="text-[10px] font-extrabold tracking-[2px] text-green-600">
                  BUSINESS ESSENTIALS
                </p>

                <h3 className="mt-3 text-2xl font-extrabold leading-tight tracking-tight text-gray-800">
                  Everything your
                  <br />
                  business needs.
                </h3>
              </div>

              <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-green-50 text-green-600">
                <Sparkles size={22} />
              </div>
            </div>

            {/* Service Cards */}
            <div className="space-y-3">
              {services.map((service) => {
                const Icon = service.icon;

                return (
                  <div
                    key={service.name}
                    className="group flex items-center gap-3 rounded-xl border border-gray-100 bg-gray-50/70 p-3 transition duration-300 hover:translate-x-1 hover:border-green-200 hover:bg-white hover:shadow-md"
                  >
                    <div className={`flex h-10 w-10 shrink-0 items-center justify-center rounded-xl ${service.color}`}>
                      <Icon size={20} />
                    </div>

                    <div className="flex-1">
                      <h4 className="text-xs font-bold text-gray-700">
                        {service.name}
                      </h4>
                      <p className="mt-1 text-[10px] text-gray-400">
                        Professional assistance
                      </p>
                    </div>

                    <CheckCircle2
                      size={19}
                      className="text-green-500"
                    />
                  </div>
                );
              })}
            </div>

            {/* Card Footer */}
            <div className="mt-6 flex items-center gap-3 border-t border-gray-100 pt-5">
              <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-gradient-to-br from-green-500 to-blue-500 text-white">
                <ShieldCheck size={20} />
              </div>

              <div>
                <h4 className="text-xs font-bold text-gray-800">
                  One partner. Complete support.
                </h4>
                <p className="mt-1 text-[10px] text-gray-400">
                  Start your journey with confidence.
                </p>
              </div>
            </div>
          </div>

          {/* Floating Card Top */}
          <div className="absolute -right-2 top-12 z-20 hidden items-center gap-3 rounded-xl border border-gray-100 bg-white p-4 shadow-xl shadow-gray-200/60 sm:flex">
            <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-green-50 text-green-600">
              <ClipboardCheck size={21} />
            </div>
            <div>
              <p className="text-xs font-bold text-gray-800">
                Licensing & Approvals
              </p>
              <p className="mt-1 text-[10px] text-gray-400">
                Professional assistance
              </p>
            </div>
          </div>

          {/* Floating Card Bottom */}
          <div className="absolute -bottom-2 -left-4 z-20 hidden items-center gap-3 rounded-xl border border-gray-100 bg-white p-4 shadow-xl shadow-gray-200/60 sm:flex">
            <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-blue-50 text-blue-600">
              <ShieldCheck size={21} />
            </div>
            <div>
              <p className="text-xs font-bold text-gray-800">
                Compliance Support
              </p>
              <p className="mt-1 text-[10px] text-gray-400">
                Your business, legally ready
              </p>
            </div>
          </div>

        </div>
      </section>

      {/* Services Strip */}
      {/* <section
        id="services"
        className="relative z-10 border-t border-gray-100 bg-white/80"
      >
        <div className="mx-auto flex max-w-[1320px] flex-col gap-6 px-6 py-8 lg:flex-row lg:items-center lg:justify-between lg:px-12">

          <p className="shrink-0 text-[10px] font-extrabold tracking-[2px] text-gray-400">
            WHAT WE HELP YOU WITH
          </p>

          <div className="flex flex-wrap items-center gap-x-6 gap-y-4 text-xs font-semibold text-gray-600">
            <span>Company Registration</span>
            <span className="hidden h-1 w-1 rounded-full bg-green-500 sm:block" />

            <span>GST Registration</span>
            <span className="hidden h-1 w-1 rounded-full bg-green-500 sm:block" />

            <span>Trade License</span>
            <span className="hidden h-1 w-1 rounded-full bg-green-500 sm:block" />

            <span>FSSAI License</span>
            <span className="hidden h-1 w-1 rounded-full bg-green-500 sm:block" />

            <span>Legal Compliance</span>
          </div>
        </div>
      </section> */}

    </main>
  );
}
