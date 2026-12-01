
import { useEffect, useState } from "react";
import { Link, useLocation, useNavigate } from "react-router-dom";
import { ArrowUpRight, Menu, X } from "lucide-react";
import logo from "../assets/logo7.webp";

export default function Header() {
  const [menuOpen, setMenuOpen] = useState(false);
  const location = useLocation();
  const navigate = useNavigate();

  useEffect(() => {
    if (!menuOpen) return;

    const handleKeyDown = (e) => {
      if (e.key === "Escape") setMenuOpen(false);
    };

    window.addEventListener("keydown", handleKeyDown);

    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [menuOpen]);

  const navLinks = [
    { label: "Home", path: "/" },
    { label: "About Us", path: "/#about" },
    { label: "Services", path: "/services" },
    { label: "Contact", path: "/#contact" },
  ];

  const handleNavigation = (path) => {
    setMenuOpen(false);

    if (path === "/" || path === "/services") {
      navigate(path);
      window.scrollTo({ top: 0, behavior: "smooth" });
      return;
    }

    const [pathname, hash] = path.split("#");

    if (location.pathname !== pathname) {
      navigate(path);
      return;
    }

    if (hash) {
      document.getElementById(hash)?.scrollIntoView({
        behavior: "smooth",
      });
    }
  };

  return (
    <header className="relative z-50 w-full bg-white">
      <nav
        aria-label="Primary navigation"
        className="relative mx-auto flex h-24 max-w-[1320px] items-center justify-between px-6 lg:px-12"
      >
        {/* Logo */}
        <Link
          to="/"
          onClick={() => {
            setMenuOpen(false);
            window.scrollTo({ top: 0, behavior: "smooth" });
          }}
          className="flex items-center gap-3"
        >
          <img
            src={logo}
            alt="Perfect Consultancy Logo"
            className="h-20 w-20 object-contain"
          />

          <div className="leading-tight">
            <h2 className="text-lg font-extrabold tracking-tight text-gray-900">
              PERFECT
            </h2>
            <p className="text-[10px] font-bold tracking-[3px] text-green-600">
              CONSULTANCY
            </p>
          </div>
        </Link>

        {/* Desktop Navigation */}
        <div className="hidden items-center gap-9 md:flex">
          {navLinks.map(({ label, path }) => (
            <button
              key={label}
              type="button"
              onClick={() => handleNavigation(path)}
              className="text-sm font-medium text-gray-600 transition hover:text-green-600"
            >
              {label}
            </button>
          ))}
        </div>

        {/* Desktop CTA */}
        <button
          type="button"
          onClick={() => handleNavigation("/#contact")}
          className="hidden items-center gap-2 rounded-lg bg-green-600 px-6 py-3 text-sm font-semibold text-white shadow-lg shadow-green-600/15 transition hover:-translate-y-1 hover:bg-green-700 md:flex"
        >
          Let's Talk <ArrowUpRight size={17} />
        </button>

        {/* Mobile Menu Button */}
        <button
          type="button"
          onClick={() => setMenuOpen(!menuOpen)}
          className="rounded-lg p-2 text-gray-800 md:hidden"
          aria-label="Toggle navigation"
          aria-expanded={menuOpen}
        >
          {menuOpen ? <X size={25} /> : <Menu size={25} />}
        </button>

        {/* Mobile Navigation */}
        {menuOpen && (
          <div className="absolute left-4 right-4 top-20 rounded-2xl border border-gray-100 bg-white p-6 shadow-xl md:hidden">
            <div className="flex flex-col gap-5">
              {navLinks.map(({ label, path }) => (
                <button
                  key={label}
                  type="button"
                  onClick={() => handleNavigation(path)}
                  className="text-left text-sm font-semibold text-gray-700 transition hover:text-green-600"
                >
                  {label}
                </button>
              ))}

              <button
                type="button"
                onClick={() => handleNavigation("/#contact")}
                className="flex items-center justify-center gap-2 rounded-lg bg-green-600 py-3 font-semibold text-white"
              >
                Let's Talk <ArrowUpRight size={17} />
              </button>
            </div>
          </div>
        )}
      </nav>
    </header>
  );
}
