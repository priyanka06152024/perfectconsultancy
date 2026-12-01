
import { Link, useParams } from "react-router-dom";
import { ArrowLeft, ArrowUpRight, ShieldCheck } from "lucide-react";
import { services } from "../data/services";

export default function ServiceDetails() {
  const { slug } = useParams();

  const service = services.find((item) => item.slug === slug);

  if (!service) {
    return (
      <main className="flex min-h-screen flex-col items-center justify-center bg-white px-6">
        <h1 className="text-3xl font-bold text-[#192B23]">
          Service Not Found
        </h1>
        <Link to="/" className="mt-5 text-green-600">
          Back to Home
        </Link>
      </main>
    );
  }

  const Icon = service.icon;

  return (
    <main className="relative min-h-screen overflow-hidden bg-white px-6 py-20 text-[#192B23]">

      <div className="pointer-events-none absolute -right-40 top-10 h-[450px] w-[450px] rounded-full bg-green-100/50 blur-[100px]" />

      <div className="relative z-10 mx-auto max-w-5xl">

        <Link
          to="/"
          className="mb-14 inline-flex items-center gap-2 text-sm font-semibold text-gray-500 transition hover:text-green-600"
        >
          <ArrowLeft size={17} />
          Back to Home
        </Link>

        <div className="max-w-3xl">

          <div className="mb-7 inline-flex items-center gap-2 rounded-full border border-green-100 bg-green-50 px-4 py-2">
            <ShieldCheck size={15} className="text-green-600" />
            <span className="text-[10px] font-bold uppercase tracking-widest text-green-700">
              {service.category}
            </span>
          </div>

          <div className={`mb-7 flex h-16 w-16 items-center justify-center rounded-2xl ${service.color}`}>
            <Icon size={30} />
          </div>

          <h1 className="text-4xl font-extrabold tracking-tight sm:text-6xl">
            {service.name}
            <span className="text-green-600">.</span>
          </h1>

          <p className="mt-7 max-w-2xl text-base leading-8 text-gray-500 sm:text-lg">
            {service.description}
          </p>

          <div className="mt-10 flex flex-wrap gap-4">

            <a
              href="/#contact"
              className="group inline-flex items-center gap-3 rounded-lg bg-green-600 px-7 py-4 text-sm font-bold text-white shadow-xl shadow-green-600/20 transition hover:-translate-y-1 hover:bg-green-700"
            >
              Get Consultation
              <ArrowUpRight
                size={19}
                className="transition group-hover:translate-x-1 group-hover:-translate-y-1"
              />
            </a>

            <Link
              to="/#services"
              className="inline-flex items-center gap-3 rounded-lg border border-gray-200 px-7 py-4 text-sm font-bold text-gray-700 transition hover:border-green-500 hover:text-green-600"
            >
              Explore Services
            </Link>

          </div>
        </div>

        <div className="mt-20 grid gap-6 border-t border-gray-100 pt-10 sm:grid-cols-3">

          {[
            "Professional Guidance",
            "Documentation Support",
            "Business-Focused Solutions",
          ].map((item) => (
            <div key={item} className="flex items-center gap-3">
              <ShieldCheck size={20} className="shrink-0 text-green-600" />
              <span className="text-sm font-semibold text-gray-700">
                {item}
              </span>
            </div>
          ))}

        </div>
      </div>
    </main>
  );
}
