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

const FAQS = [
  {
    question: "What platforms does Vortix support?",
    answer:
      "Vortix currently supports deploying on Pump.fun, Bonk, and Bonkers. We're always adding new platforms based on demand.",
  },
  {
    question: "How much does Vortix cost?",
    answer:
      "Vortix charges a 1% fee per transaction. No monthly subscriptions, no hidden costs. You only pay when you trade.",
  },
];

export default function FaqSection() {
  const ref = useRef<HTMLDivElement>(null);
  const inView = useInView(ref);
  const [openIdx, setOpenIdx] = useState<number | null>(null);

  return (
    <section ref={ref} id="faq" className="py-24 px-6" data-testid="faq-section">
      <div className="max-w-2xl mx-auto">
        {/* Header */}
        <div
          className={`text-center mb-12 transition-all duration-700 ${
            inView ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8"
          }`}
        >
          <h2 className="text-3xl md:text-4xl font-bold text-white" data-testid="faq-title">
            F.A.Q
          </h2>
        </div>

        {/* FAQ items */}
        <div className="space-y-2">
          {FAQS.map((faq, i) => (
            <div
              key={i}
              className={`transition-all duration-700 ${
                inView ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8"
              }`}
              style={{ transitionDelay: `${100 + i * 120}ms` }}
              data-testid={`faq-item-${i}`}
            >
              <button
                onClick={() => setOpenIdx(openIdx === i ? null : i)}
                className="w-full flex items-center justify-between px-5 py-4 rounded-xl border border-white/6 bg-white/[0.02] hover:bg-white/[0.04] hover:border-white/10 transition-all duration-200 text-left group"
                data-testid={`faq-button-${i}`}
              >
                <span className="text-sm font-medium text-white" data-testid={`faq-question-${i}`}>
                  {faq.question}
                </span>
                <span
                  className={`ml-4 shrink-0 text-gray-500 transition-transform duration-300 ${
                    openIdx === i ? "rotate-45" : ""
                  }`}
                >
                  <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
                    <line x1="12" y1="5" x2="12" y2="19"/>
                    <line x1="5" y1="12" x2="19" y2="12"/>
                  </svg>
                </span>
              </button>
              <div
                className={`overflow-hidden transition-all duration-300 ease-in-out ${
                  openIdx === i ? "max-h-40 opacity-100" : "max-h-0 opacity-0"
                }`}
                data-testid={`faq-answer-${i}`}
              >
                <p className="px-5 py-4 text-sm text-gray-500 leading-relaxed border-x border-b border-white/6 rounded-b-xl bg-white/[0.01]">
                  {faq.answer}
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
