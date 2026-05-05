import { useEffect, useRef, useState } from "react";

function useInView(ref: React.RefObject<Element | null>, threshold = 0.2) {
  const [inView, setInView] = useState(false);
  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => { if (entry.isIntersecting) setInView(true); },
      { threshold }
    );
    if (ref.current) observer.observe(ref.current);
    return () => observer.disconnect();
  }, [ref, threshold]);
  return inView;
}

const MODES = [
  {
    name: "Bundle",
    description: "Bundle with your creator wallets in block 0 to secure initial supply. Instant execution across all wallets simultaneously.",
    icon: (
      <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
        <rect x="2" y="7" width="20" height="14" rx="2" ry="2"/>
        <path d="M16 21V5a2 2 0 0 0-2-2h-4a2 2 0 0 0-2 2v16"/>
      </svg>
    ),
  },
  {
    name: "Snipe",
    description: "Automatically snipe your token with configurable delay, target block, slippage and priority fees. React faster than anyone.",
    badge: "+",
    icon: (
      <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
        <circle cx="12" cy="12" r="10"/>
        <circle cx="12" cy="12" r="3"/>
        <line x1="12" y1="2" x2="12" y2="5"/>
        <line x1="12" y1="19" x2="12" y2="22"/>
        <line x1="2" y1="12" x2="5" y2="12"/>
        <line x1="19" y1="12" x2="22" y2="12"/>
      </svg>
    ),
  },
  {
    name: "LBS",
    description: "Launch, Bundle, and Snipe in one flow. Deploy your token and execute bundle + snipe buys in a single coordinated action.",
    icon: (
      <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
        <polygon points="13 2 3 14 12 14 11 22 21 10 12 10 13 2"/>
      </svg>
    ),
  },
];

export default function LaunchModesSection() {
  const ref = useRef<HTMLDivElement>(null);
  const inView = useInView(ref);

  return (
    <section ref={ref} className="py-24 px-6" id="features" data-testid="launch-modes-section">
      <div className="max-w-5xl mx-auto">
        {/* Section header */}
        <div
          className={`text-center mb-16 transition-all duration-700 ${inView ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8"}`}
        >
          <h2 className="text-3xl md:text-4xl font-bold text-white mb-4" data-testid="launch-modes-title">
            Launch Modes
          </h2>
          <p className="text-gray-500 text-base" data-testid="launch-modes-subtitle">
            Choose how you launch. Every mode built for a different strategy.
          </p>
        </div>

        {/* Mode cards */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          {MODES.map((mode, i) => (
            <div
              key={mode.name}
              className={`relative feature-card rounded-xl p-6 transition-all duration-700 ${
                inView ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8"
              }`}
              style={{ transitionDelay: `${100 + i * 120}ms` }}
              data-testid={`launch-mode-card-${i}`}
            >
              {/* Badge */}
              {mode.badge && (
                <span className="absolute top-4 right-4 text-xs font-bold text-[#8761FF] bg-[#8761FF]/10 border border-[#8761FF]/20 px-2 py-0.5 rounded-full">
                  {mode.badge}
                </span>
              )}

              {/* Icon */}
              <div className="flex items-center justify-center w-10 h-10 rounded-lg bg-[#8761FF]/10 text-[#8761FF] mb-4">
                {mode.icon}
              </div>

              {/* Name */}
              <h3 className="text-lg font-semibold text-white mb-2" data-testid={`launch-mode-name-${i}`}>
                {mode.name}
              </h3>

              {/* Description */}
              <p className="text-sm text-gray-500 leading-relaxed" data-testid={`launch-mode-desc-${i}`}>
                {mode.description}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
