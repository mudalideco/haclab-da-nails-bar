"use client";

import { useEffect, useRef } from "react";
import gsap from "gsap";
import ScrollTrigger from "gsap/ScrollTrigger";
import { SplitReveal } from "@/components/primitives/SplitReveal";
import { Gift, Sparkles } from "lucide-react";

gsap.registerPlugin(ScrollTrigger);

const OFFERS = [
  {
    title: "First-Time Client",
    subtitle: "New to Da Nails Bar?",
    description:
      "Enjoy 15% off your first manicure or pedicure when you mention this offer. Welcome to the family!",
    code: "NEW15",
    bg: "linear-gradient(135deg, #b76e79, #8e4954)",
  },
  {
    title: "Student Special",
    subtitle: "Show your student ID",
    description:
      "Full-time students receive 10% off all services every Wednesday and Thursday. Treat yourself between classes.",
    code: "STUDENT10",
    bg: "linear-gradient(135deg, #d4af37, #b8962e)",
  },
  {
    title: "Refer & Earn",
    subtitle: "Share the love",
    description:
      "Refer a friend and both get UGX 10,000 off your next visit. The more you share, the more you save!",
    code: "FRIEND10K",
    bg: "linear-gradient(135deg, #800020, #a3364a)",
  },
];

export default function OffersSection() {
  const sectionRef = useRef<HTMLElement>(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.from(sectionRef.current?.querySelectorAll(".offer-card"), {
        y: 50,
        opacity: 0,
        duration: 0.8,
        stagger: 0.15,
        ease: "power3.out",
        scrollTrigger: {
          trigger: sectionRef.current,
          start: "top 80%",
          once: true,
        },
      });
    }, sectionRef);
    return () => ctx.revert();
  }, []);

  return (
    <section
      id="offers"
      ref={sectionRef}
      className="relative py-24 sm:py-32 overflow-hidden"
      style={{ backgroundColor: "var(--background)" }}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section header */}
        <div className="text-center max-w-2xl mx-auto mb-16">
          <p
            className="inline-block text-xs sm:text-sm uppercase tracking-[0.25em] mb-4 font-medium"
            style={{ color: "var(--primary)" }}
          >
            Offers & Promotions
          </p>
          <h2 className="text-3xl sm:text-4xl md:text-5xl font-heading font-bold leading-[1.15] mb-6">
            <SplitReveal
              type="words"
              stagger={0.04}
              duration={0.8}
              ease="power4.out"
            >
              Exclusive Deals for You
            </SplitReveal>
          </h2>
          <p className="text-base sm:text-lg opacity-70 leading-relaxed">
            Because everyone deserves to look good without breaking the bank.
          </p>
        </div>

        {/* Offers Grid */}
        <div className="grid md:grid-cols-3 gap-6 max-w-5xl mx-auto">
          {OFFERS.map((offer, index) => (
            <div
              key={index}
              className="offer-card relative rounded-2xl overflow-hidden text-white p-6 sm:p-8 min-h-[280px] flex flex-col"
              style={{ background: offer.bg }}
            >
              <Gift className="absolute top-4 right-4 w-8 h-8 opacity-20" />

              <Sparkles className="w-6 h-6 mb-4 opacity-80" />

              <p className="text-xs uppercase tracking-[0.15em] mb-2 opacity-80">
                {offer.subtitle}
              </p>
              <h3 className="text-xl sm:text-2xl font-heading font-bold mb-3">
                {offer.title}
              </h3>
              <p className="text-sm leading-relaxed opacity-90 mb-6 flex-1">
                {offer.description}
              </p>

              <div className="mt-auto">
                <p className="text-xs uppercase tracking-[0.15em] mb-2 opacity-70">
                  Use code
                </p>
                <div className="inline-block px-4 py-2 rounded-lg bg-white/20 backdrop-blur-sm text-sm font-mono font-bold">
                  {offer.code}
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
