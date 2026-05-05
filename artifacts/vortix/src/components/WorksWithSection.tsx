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

const PLATFORMS = [
  {
    name: "Pump.fun",
    logo: "https://vortexdeployer.com/pumpfun.png",
  },
  {
    name: "Bonk",
    logo: "https://vortexdeployer.com/assets/bonk.png",
  },
  {
    name: "Bags",
    logo: "https://vortexdeployer.com/assets/bags.png",
  },
];

export default function WorksWithSection() {
  const ref = useRef<HTMLDivElement>(null);
  const inView = useInView(ref);

  return (
    <section ref={ref} className="py-12 px-6 border-y border-white/5" data-testid="works-with-section">
      <div className="max-w-5xl mx-auto">
        <div
          className={`flex flex-col md:flex-row items-center justify-center gap-8 md:gap-16 transition-all duration-700 ${
            inView ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8"
          }`}
        >
          <span className="text-xs text-gray-600 uppercase tracking-widest font-medium shrink-0" data-testid="works-with-label">
            Works With
          </span>
          <div className="flex items-center gap-10 md:gap-16 flex-wrap justify-center">
            {PLATFORMS.map((platform, i) => (
              <div
                key={platform.name}
                className={`flex items-center gap-2.5 transition-all duration-700 ${
                  inView ? "opacity-100 translate-y-0" : "opacity-0 translate-y-4"
                }`}
                style={{ transitionDelay: `${100 + i * 100}ms` }}
                data-testid={`platform-${i}`}
              >
                <img
                  src={platform.logo}
                  alt={platform.name}
                  className="w-6 h-6 object-contain rounded"
                  onError={(e) => {
                    (e.target as HTMLImageElement).style.display = "none";
                  }}
                />
                <span className="text-sm text-gray-400 font-medium">{platform.name}</span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
