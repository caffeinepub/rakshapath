import { Menu, Shield, X } from "lucide-react";
import { useEffect, useState } from "react";
import type { View } from "../hooks/useQueries";

interface NavbarProps {
  activeView: View;
  onViewChange: (view: View) => void;
}

export default function Navbar({ activeView, onViewChange }: NavbarProps) {
  const [isScrolled, setIsScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => setIsScrolled(window.scrollY > 20);
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  // Learning Hub and Intelligence Feed are hidden for now (kept in code, not shown in nav)
  const navLinks: { label: string; view: View }[] = [
    { label: "Home", view: "home" },
  ];

  const handleNav = (view: View) => {
    onViewChange(view);
    setMobileOpen(false);
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        isScrolled
          ? "glass border-b border-white/[0.06] shadow-lg shadow-black/40"
          : "bg-transparent"
      }`}
    >
      <nav className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between">
        {/* Logo */}
        <button
          type="button"
          onClick={() => handleNav("home")}
          className="flex items-center gap-2.5 group"
          data-ocid="nav.link"
        >
          <div className="relative">
            <Shield
              size={28}
              className="text-blue-accent group-hover:drop-shadow-[0_0_8px_rgba(59,130,246,0.8)] transition-all duration-300"
              fill="rgba(59,130,246,0.15)"
            />
            <div className="absolute inset-0 bg-orange-accent/20 rounded-full blur-md opacity-0 group-hover:opacity-100 transition-opacity" />
          </div>
          <span className="font-jakarta font-bold text-lg text-primary-rp tracking-wide">
            Raksha<span className="text-orange-accent">Path</span>
          </span>
        </button>

        {/* Desktop Nav */}
        <div className="hidden md:flex items-center gap-1">
          {navLinks.map((link) => (
            <button
              type="button"
              key={link.view}
              onClick={() => handleNav(link.view)}
              data-ocid="nav.link"
              className={`px-4 py-2 text-sm font-medium rounded-lg transition-all duration-200 ${
                activeView === link.view
                  ? "text-orange-accent bg-orange-accent/10"
                  : "text-secondary-rp hover:text-primary-rp hover:bg-white/5"
              }`}
            >
              {link.label}
            </button>
          ))}
        </div>

        {/* Right side */}
        <div className="hidden md:flex items-center gap-3">
          <button
            type="button"
            onClick={() => handleNav("home")}
            data-ocid="nav.primary_button"
            className="px-5 py-2 text-sm font-semibold text-orange-accent border border-orange-accent/50 rounded-full
              hover:bg-orange-accent hover:text-white hover:orange-glow transition-all duration-300"
          >
            Initialize Engagement
          </button>
        </div>

        {/* Mobile hamburger */}
        <button
          type="button"
          className="md:hidden p-2 text-secondary-rp hover:text-primary-rp transition-colors"
          onClick={() => setMobileOpen(!mobileOpen)}
          data-ocid="nav.toggle"
          aria-label="Toggle menu"
        >
          {mobileOpen ? <X size={22} /> : <Menu size={22} />}
        </button>
      </nav>

      {/* Mobile Menu */}
      {mobileOpen && (
        <div className="md:hidden glass border-t border-white/[0.06] px-4 pb-4 pt-2 animate-fade-in-up">
          {navLinks.map((link) => (
            <button
              type="button"
              key={link.view}
              onClick={() => handleNav(link.view)}
              data-ocid="nav.link"
              className={`w-full text-left px-4 py-3 text-sm font-medium rounded-lg transition-all duration-200 block ${
                activeView === link.view
                  ? "text-orange-accent bg-orange-accent/10"
                  : "text-secondary-rp hover:text-primary-rp hover:bg-white/5"
              }`}
            >
              {link.label}
            </button>
          ))}
          <button
            type="button"
            onClick={() => handleNav("home")}
            data-ocid="nav.primary_button"
            className="mt-2 w-full px-5 py-2.5 text-sm font-semibold text-orange-accent border border-orange-accent/50 rounded-full
              hover:bg-orange-accent hover:text-white transition-all duration-300"
          >
            Initialize Engagement
          </button>
        </div>
      )}
    </header>
  );
}
