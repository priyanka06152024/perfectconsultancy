
import React, { useState } from "react";

import {
  ArrowUpRight,
  ShieldCheck,
  FileCheck,
  Utensils,
  Building2,
  Flame,
  Globe,
  Award,
  Search,
  MapPin,
  Palette,
  Megaphone,
  Monitor,
  Sparkles,
  Landmark,
} from "lucide-react";

const groups = [
  {
    label: "BUSINESS LICENSING & COMPLIANCE",
    title: "Business Registrations",
    subtitle: "Government approvals, registrations and statutory compliance.",
    color: "#269B50",
    bg: "#EAF5EC",

    items: [
      ["Government Approvals", Landmark],
      ["Company Registration", Building2],
      ["GST Registration", FileCheck],
      ["FSSAI License", Utensils],
      ["MCD License", Building2],
      ["DPCC Consent", Globe],
      ["Excise License", Flame],
      ["MSME / Udyam Registration", Award],
      ["Statutory Compliance", ShieldCheck],
    ],
  },

  {
    label: "DIGITAL & WEB SERVICES",
    title: "Digital Solutions",
    subtitle: "Everything to build and grow your online presence.",
    color: "#258BC7",
    bg: "#EAF3FA",

    items: [
      ["Website Development", Monitor],
      ["SEO Services", Search],
      ["Google Business Profile Optimization", MapPin],
      ["Social Media Marketing", Megaphone],
      ["Digital Advertising", Sparkles],
      ["Branding", Palette],
    ],
  },
];

export default function ServicesSection() {
  const [active, setActive] = useState("all");

  const visibleGroups =
    active === "all" ? groups : groups.filter((g) => g.label === active);

  return (
    <section
      id="services"
      className="relative overflow-hidden bg-[#F6FAF7] py-24 lg:py-28"
    >
      {/* Background Decoration */}
      <div className="pointer-events-none absolute -right-40 top-0 h-96 w-96 rounded-full bg-[#269B50]/[0.05] blur-3xl" />

      <div className="relative mx-auto max-w-7xl px-6 lg:px-10">

        {/* Heading */}
        <div className="text-center">
          <div className="mb-5 flex items-center justify-center gap-3">
            <span className="h-[2px] w-8 bg-[#269B50]" />

            <span className="text-xs font-bold uppercase tracking-[0.22em] text-[#269B50]">
              Our Expertise
            </span>

            <span className="h-[2px] w-8 bg-[#269B50]" />
          </div>

          <h2 className="text-4xl font-bold tracking-tight text-[#192B23] sm:text-5xl">
            Services That Move
            <span className="text-[#269B50]"> You Forward.</span>
          </h2>

          <p className="mx-auto mt-4 max-w-xl text-sm leading-7 text-[#192B23]/55">
            From business registrations to digital solutions, find everything
            your business needs in one place.
          </p>
        </div>

        {/* Filter Buttons */}
        <div className="mt-10 flex flex-wrap justify-center gap-2">
          {[
            ["all", "All Services"],
            ["BUSINESS LICENSING & COMPLIANCE", "Licenses & Registrations"],
            ["DIGITAL & WEB SERVICES", "Digital & Web"],
          ].map(([id, label]) => (
            <button
              key={id}
              onClick={() => setActive(id)}
              className={`rounded-full px-5 py-3 text-xs font-semibold transition-all duration-300 ${
                active === id
                  ? "bg-[#192B23] text-white shadow-lg"
                  : "border border-[#192B23]/10 bg-white text-[#192B23]/60 hover:border-[#269B50]/40 hover:text-[#269B50]"
              }`}
            >
              {label}
            </button>
          ))}
        </div>

        {/* Service Groups */}
        <div className="mt-14 space-y-14">
          {visibleGroups.map((group) => (
            <div key={group.label}>

              {/* Group Heading */}
              <div className="mb-6 flex items-end justify-between gap-4">
                <div>
                  <span
                    className="text-[10px] font-bold tracking-[0.2em]"
                    style={{ color: group.color }}
                  >
                    {group.label}
                  </span>

                  <h3 className="mt-2 text-2xl font-bold text-[#192B23]">
                    {group.title}
                  </h3>

                  <p className="mt-1 text-xs text-[#192B23]/50">
                    {group.subtitle}
                  </p>
                </div>

                <span className="hidden rounded-full bg-white px-4 py-2 text-xs font-semibold text-[#192B23]/50 sm:block">
                  {String(group.items.length).padStart(2, "0")} Services
                </span>
              </div>

              {/* Service Cards */}
              <div className="grid grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-4">
                {group.items.map(([name, Icon], index) => (
                  <a
                    href="/contact-us"
                    key={name}
                    className="group relative flex min-h-[145px] flex-col justify-between overflow-hidden rounded-2xl border border-[#192B23]/[0.06] bg-white p-4 shadow-[0_4px_20px_rgba(25,43,35,0.025)] transition-all duration-300 hover:-translate-y-1.5 hover:border-[var(--service-color)]/40 hover:shadow-[0_14px_30px_var(--service-shadow)] sm:min-h-[155px] sm:p-5"
                    style={{
                      "--service-color": group.color,
                      "--service-shadow":
                        group.color === "#258BC7"
                          ? "rgba(37,139,199,0.12)"
                          : "rgba(38,155,80,0.10)",
                      animation: `tileIn .45s ease-out ${index * 35}ms both`,
                    }}
                  >

                    {/* Hover Background */}
                    <div
                      className="absolute -right-8 -top-8 h-24 w-24 rounded-full opacity-0 blur-2xl transition-all duration-500 group-hover:opacity-100"
                      style={{
                        backgroundColor: group.color + "35",
                      }}
                    />

                    {/* Icon & Arrow */}
                    <div className="relative flex items-start justify-between">
                      <div
                        className="flex h-11 w-11 items-center justify-center rounded-xl transition-all duration-300 group-hover:scale-110 group-hover:rotate-[-6deg]"
                        style={{
                          backgroundColor: group.bg,
                          color: group.color,
                        }}
                      >
                        <Icon size={21} strokeWidth={1.8} />
                      </div>

                      <ArrowUpRight
                        size={17}
                        className="text-[#192B23]/20 transition-all duration-300 group-hover:-translate-y-1 group-hover:translate-x-1 group-hover:text-[var(--service-color)]"
                      />
                    </div>

                    {/* Service Name */}
                    <div className="relative mt-5">
                      <h4 className="text-[12px] font-bold leading-5 text-[#192B23] transition-colors group-hover:text-[var(--service-color)] sm:text-sm">
                        {name}
                      </h4>

                      <div
                        className="mt-2 h-[2px] w-5 rounded-full transition-all duration-500 group-hover:w-12"
                        style={{
                          backgroundColor: group.color,
                        }}
                      />
                    </div>

                  </a>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Animations */}
      <style>{`
        @keyframes tileIn {
          from {
            opacity: 0;
            transform: translateY(14px);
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
