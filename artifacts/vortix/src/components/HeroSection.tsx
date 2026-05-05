import { useEffect, useRef, useState } from "react";

const WORDS = ["Deploy.", "Snipe.", "Dominate."];

function useTypewriter(words: string[]) {
  const [displayed, setDisplayed] = useState("");
  const [wordIdx, setWordIdx] = useState(0);
  const [charIdx, setCharIdx] = useState(0);
  const [deleting, setDeleting] = useState(false);

  useEffect(() => {
    const current = words[wordIdx];
    let timeout: ReturnType<typeof setTimeout>;

    if (!deleting && charIdx < current.length) {
      timeout = setTimeout(() => setCharIdx((c) => c + 1), 80);
    } else if (!deleting && charIdx === current.length) {
      timeout = setTimeout(() => setDeleting(true), 1800);
    } else if (deleting && charIdx > 0) {
      timeout = setTimeout(() => setCharIdx((c) => c - 1), 45);
    } else if (deleting && charIdx === 0) {
      setDeleting(false);
      setWordIdx((w) => (w + 1) % words.length);
    }

    setDisplayed(current.slice(0, charIdx));
    return () => clearTimeout(timeout);
  }, [charIdx, deleting, wordIdx, words]);

  return displayed;
}

export default function HeroSection() {
  const text = useTypewriter(WORDS);
  const sectionRef = useRef<HTMLDivElement>(null);
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const timer = setTimeout(() => setVisible(true), 100);
    return () => clearTimeout(timer);
  }, []);

  return (
    <section
      ref={sectionRef}
      className="relative min-h-screen flex flex-col items-center justify-center pt-14 pb-0 overflow-hidden"
      data-testid="hero-section"
    >
      {/* Background glow */}
      <div className="absolute inset-0 purple-glow-bg pointer-events-none" />
      <div className="absolute top-1/4 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[300px] bg-[#8761FF]/8 rounded-full blur-[120px] pointer-events-none" />

      <div className="relative z-10 flex flex-col items-center text-center px-6 max-w-4xl mx-auto">
        {/* Headline */}
        <h1
          className={`text-5xl md:text-7xl font-bold mb-6 transition-all duration-700 ${visible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8"}`}
          data-testid="hero-headline"
        >
          <span className="text-white">{text}</span>
          <span className="animate-blink text-[#8761FF] ml-1">|</span>
        </h1>

        {/* Subheadline */}
        <p
          className={`text-base md:text-lg text-gray-400 max-w-xl mb-4 transition-all duration-700 delay-200 ${visible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8"}`}
          data-testid="hero-subheadline"
          style={{ transitionDelay: "200ms" }}
        >
          The only tool you need for launching memecoins.
        </p>
        <p
          className={`text-base md:text-lg max-w-xl mb-10 transition-all duration-700 ${visible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8"}`}
          style={{ transitionDelay: "350ms" }}
          data-testid="hero-subheadline-2"
        >
          <span className="text-[#8761FF] font-medium">Track, analyze, execute, launch</span>
          <span className="text-gray-400"> — all from one platform.</span>
        </p>

        {/* CTA Button */}
        <div
          className={`transition-all duration-700 ${visible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8"}`}
          style={{ transitionDelay: "500ms" }}
        >
          <a
            href="https://vortexdeployer.com/login"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center px-8 py-3 text-sm font-medium text-white border border-[#403079] rounded bg-transparent hover:bg-[#8761FF]/15 hover:border-[#8761FF]/60 transition-all duration-300 group"
            data-testid="button-get-started"
          >
            Get Started
          </a>
        </div>
      </div>

      {/* Dashboard Preview Image */}
      <div
        className={`relative z-10 w-full max-w-5xl mx-auto px-6 mt-16 transition-all duration-1000 ${visible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-16"}`}
        style={{ transitionDelay: "700ms" }}
        data-testid="hero-preview-image"
      >
        <div className="relative rounded-xl overflow-hidden border border-white/8 shadow-2xl animate-float" style={{ animationDelay: "1s" }}>
          {/* Gradient overlay on top */}
          <div className="absolute inset-0 bg-gradient-to-t from-[#06070B] via-transparent to-transparent z-10 pointer-events-none" style={{ top: "70%" }} />
          <img
            src="https://vortexdeployer.com/assets/preview.png"
            alt="Vortix Platform Dashboard"
            className="w-full h-auto object-cover"
            loading="eager"
          />
        </div>
      </div>
    </section>
  );
}
