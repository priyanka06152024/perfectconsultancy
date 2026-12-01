
import {
  ArrowUpRight,
  ArrowRight,
  MapPin,
  Phone,
  Mail,
  Clock3,
  MessageCircle,
} from "lucide-react";

const services = [
  "Company Registration",
  "GST Registration",
  "Trade License",
  "Health Trade License",
  "Eating House License",
  "FSSAI License",
  "MSME / Udyam Registration",
];

const quickLinks = [
  ["Home", "#top"],
  ["About Us", "#about"],
  ["Our Services", "#services"],
  ["Contact Us", "#contact"],
];

const Footer = () => {
  return (
    <footer id="footer" className="bg-[#192B23] text-white">
      <div className="mx-auto max-w-7xl px-6 lg:px-10">

        {/* CTA */}
        <div className="flex flex-col justify-between gap-8 border-b border-white/15 py-16 md:flex-row md:items-end">
          <div className="max-w-2xl">
            <p className="mb-4 text-xs font-semibold uppercase tracking-[0.22em] text-[#72D58D]">
              Let's make it official
            </p>

            <h2 className="text-3xl font-semibold leading-tight tracking-tight sm:text-5xl">
              Starting a business?
              <br />
              <span className="text-[#72D58D]">
                Let's get it registered.
              </span>
            </h2>

            <p className="mt-5 max-w-lg text-sm leading-7 text-white/55">
              From registrations to licenses and compliance, let our team
              help you handle the paperwork while you focus on your business.
            </p>
          </div>

          <a
            href="https://wa.me/919717202879"
            target="_blank"
            rel="noopener noreferrer"
            className="group flex w-fit items-center gap-3 rounded-full bg-[#269B50] px-7 py-4 text-sm font-semibold transition hover:bg-[#31B861]"
          >
            <MessageCircle size={18} />
            Get in Touch
            <ArrowUpRight
              size={17}
              className="transition-transform group-hover:-translate-y-1 group-hover:translate-x-1"
            />
          </a>
        </div>

        {/* Footer content */}
        <div className="grid grid-cols-1 gap-12 py-14 sm:grid-cols-2 lg:grid-cols-[1.35fr_1fr_1fr_1.3fr] lg:gap-10">

          {/* Brand */}
          <div>
            <a href="#top" className="text-2xl font-bold tracking-tight">
              PERFECT<span className="text-[#72D58D]">.</span>
            </a>

            <p className="mt-5 max-w-xs text-sm leading-7 text-white/55">
              Perfect Global Consultancy helps startups, entrepreneurs,
              and established businesses with registrations, licensing,
              and business compliance services.
            </p>

            <a
              href="https://www.perfectconsultancy.co/about-us"
              target="_blank"
              rel="noopener noreferrer"
              className="mt-6 inline-flex items-center gap-2 text-sm font-medium text-[#72D58D] transition hover:text-white"
            >
              Discover our company <ArrowUpRight size={15} />
            </a>
          </div>

          {/* Services */}
          <div>
            <h3 className="mb-6 text-sm font-semibold">Our Services</h3>

            <ul className="space-y-3">
              {services.map((service) => (
                <li key={service}>
                  <a
                    href="#services"
                    className="text-sm text-white/55 transition hover:text-[#72D58D]"
                  >
                    {service}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Quick links */}
          <div>
            <h3 className="mb-6 text-sm font-semibold">Quick Links</h3>

            <ul className="space-y-3">
              {quickLinks.map(([label, link]) => (
                <li key={label}>
                  <a
                    href={link}
                    className="text-sm text-white/55 transition hover:text-[#72D58D]"
                  >
                    {label}
                  </a>
                </li>
              ))}
            </ul>

            <div className="mt-9">
              <h3 className="mb-4 text-sm font-semibold">Business Hours</h3>
              <div className="flex items-start gap-3 text-sm text-white/55">
                <Clock3 size={17} className="mt-0.5 shrink-0 text-[#72D58D]" />
                <p>
                  Monday – Sunday
                  <br />
                  10:00 AM – 10:00 PM
                </p>
              </div>
            </div>
          </div>

          {/* Contact */}
          <div>
            <h3 className="mb-6 text-sm font-semibold">Contact Us</h3>

            <div className="space-y-5 text-sm text-white/55">

              <a
                href="https://www.google.com/maps/search/?api=1&query=B-4+First+Floor+Prahlad+Market+Karol+Bagh+New+Delhi+110005"
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-start gap-3 transition hover:text-[#72D58D]"
              >
                <MapPin size={18} className="mt-1 shrink-0 text-[#72D58D]" />
                <span>
                  B-4, First Floor, Prahlad Market,
                  Block 52, Above Paulson Dry Cleaners,
                  Desh Bandhu Gupta Road,
                  Karol Bagh, New Delhi – 110005
                </span>
              </a>

              <a
                href="tel:+919717202879"
                className="flex items-center gap-3 transition hover:text-[#72D58D]"
              >
                <Phone size={17} className="shrink-0 text-[#72D58D]" />
                +91 97172 02879
              </a>

              <a
                href="tel:+919971522879"
                className="flex items-center gap-3 transition hover:text-[#72D58D]"
              >
                <Phone size={17} className="shrink-0 text-[#72D58D]" />
                +91 99715 22879
              </a>

              <a
                href="tel:+911145636736"
                className="flex items-center gap-3 transition hover:text-[#72D58D]"
              >
                <Phone size={17} className="shrink-0 text-[#72D58D]" />
                011-45636736
              </a>

              <a
                href="https://wa.me/919717202879"
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-3 transition hover:text-[#72D58D]"
              >
                <MessageCircle size={17} className="shrink-0 text-[#72D58D]" />
                WhatsApp Us
              </a>

              <a
                href="mailto:info@pgcagency.in"
                className="flex items-center gap-3 transition hover:text-[#72D58D]"
              >
                <Mail size={17} className="shrink-0 text-[#72D58D]" />
                info@pgcagency.in
              </a>
            </div>
          </div>
        </div>

        {/* Bottom bar */}
        <div className="flex flex-col justify-between gap-5 border-t border-white/15 py-6 text-xs text-white/40 sm:flex-row sm:items-center">
          <p>
            © {new Date().getFullYear()} Perfect Global Consultancy.
            All rights reserved.
          </p>

          <div className="flex flex-wrap gap-5">
            <a
              href="https://www.perfectconsultancy.co/"
              target="_blank"
              rel="noopener noreferrer"
              className="transition hover:text-white"
            >
              Perfect Consultancy
            </a>

            <a
              href="https://www.pgcagency.in/"
              target="_blank"
              rel="noopener noreferrer"
              className="transition hover:text-white"
            >
              PGC Agency
            </a>
          </div>

          <a
            href="#top"
            className="flex items-center gap-2 transition hover:text-[#72D58D]"
          >
            Back to top <ArrowRight size={14} />
          </a>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
