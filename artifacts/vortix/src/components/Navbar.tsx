import { useState, useEffect } from "react";
import VortixLogo from "@/components/VortixLogo";

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 20);
    window.addEventListener("scroll", onScroll);
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const scrollTo = (id: string) => {
    setMobileOpen(false);
    const el = document.getElementById(id);
    if (el) el.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        scrolled
          ? "bg-[#06070B]/90 backdrop-blur-md border-b border-white/5"
          : "bg-transparent"
      }`}
      data-testid="navbar"
    >
      <div className="max-w-7xl mx-auto px-6 h-14 flex items-center justify-between">
        {/* Logo */}
        <a href="/" className="flex items-center gap-2 group" data-testid="link-logo">
          <VortixLogo />
        </a>

        {/* Desktop Nav */}
        <nav className="hidden md:flex items-center gap-8" data-testid="desktop-nav">
          <button
            onClick={() => scrollTo("features")}
            className="text-sm text-gray-400 hover:text-white transition-colors duration-200 cursor-pointer"
            data-testid="link-features"
          >
            Features
          </button>
          <button
            onClick={() => scrollTo("faq")}
            className="text-sm text-gray-400 hover:text-white transition-colors duration-200 cursor-pointer"
            data-testid="link-faq"
          >
            FAQ
          </button>
        </nav>

        {/* Right side */}
        <div className="hidden md:flex items-center gap-3" data-testid="nav-right">
          {/* X / Twitter link */}
          <a
            href="https://x.com/VortixDeployer"
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center justify-center w-8 h-8 text-gray-400 hover:text-white transition-colors duration-200"
            data-testid="link-x-twitter"
            aria-label="X (Twitter)"
          >
            <svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor">
              <path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-4.714-6.231-5.401 6.231H2.748l7.73-8.835L1.254 2.25H8.08l4.253 5.622zm-1.161 17.52h1.833L7.084 4.126H5.117z" />
            </svg>
          </a>

          <a
            href="https://vortexdeployer.com/login"
            target="_blank"
            rel="noopener noreferrer"
            className="px-4 py-1.5 text-sm font-medium text-white border border-[#403079] rounded bg-[#0B0D14] hover:bg-[#403079]/30 transition-all duration-200"
            data-testid="button-launch-app"
          >
            Launch App
          </a>
        </div>

        {/* Mobile hamburger */}
        <button
          className="md:hidden flex flex-col gap-1.5 p-2"
          onClick={() => setMobileOpen(!mobileOpen)}
          data-testid="button-mobile-menu"
          aria-label="Toggle menu"
        >
          <span className={`w-5 h-0.5 bg-white transition-all ${mobileOpen ? "rotate-45 translate-y-2" : ""}`} />
          <span className={`w-5 h-0.5 bg-white transition-all ${mobileOpen ? "opacity-0" : ""}`} />
          <span className={`w-5 h-0.5 bg-white transition-all ${mobileOpen ? "-rotate-45 -translate-y-2" : ""}`} />
        </button>
      </div>

      {/* Mobile menu */}
      {mobileOpen && (
        <div className="md:hidden bg-[#0B0D14] border-b border-white/5 px-6 py-4 flex flex-col gap-4" data-testid="mobile-menu">
          <button onClick={() => scrollTo("features")} className="text-sm text-gray-400 hover:text-white text-left" data-testid="mobile-link-features">Features</button>
          <button onClick={() => scrollTo("faq")} className="text-sm text-gray-400 hover:text-white text-left" data-testid="mobile-link-faq">FAQ</button>
          <a href="https://x.com/VortixDeployer" target="_blank" rel="noopener noreferrer" className="text-sm text-gray-400 hover:text-white flex items-center gap-2" data-testid="mobile-link-x">
            <svg width="14" height="14" viewBox="0 0 24 24" fill="currentColor"><path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-4.714-6.231-5.401 6.231H2.748l7.73-8.835L1.254 2.25H8.08l4.253 5.622zm-1.161 17.52h1.833L7.084 4.126H5.117z" /></svg>
            X (Twitter)
          </a>
          <a href="https://vortexdeployer.com/login" target="_blank" rel="noopener noreferrer" className="px-4 py-2 text-sm font-medium text-white border border-[#403079] rounded bg-[#0B0D14] text-center" data-testid="mobile-button-launch-app">
            Launch App
          </a>
        </div>
      )}
    </header>
  );
}
