"use client";

import { useEffect, useRef } from "react";
import gsap from "gsap";
import ScrollTrigger from "gsap/ScrollTrigger";
import { SplitReveal } from "@/components/primitives/SplitReveal";
import { Check } from "lucide-react";

gsap.registerPlugin(ScrollTrigger);

const PRICING = [
  {
    name: "Essentials",
    price: "UGX 35K",
    description: "Perfect for a quick refresh",
    features: [
      "Classic Manicure",
      "Polish Application",
      "Nail Shaping",
      "Cuticle Care",
      "Hand Massage (5 min)",
    ],
    popular: false,
  },
  {
    name: "Signature",
    price: "UGX 65K",
    description: "Our most loved experience",
    features: [
      "Spa Manicure + Pedicure",
      "Gel Polish (both hands & feet)",
      "Exfoliating Scrub",
      "Paraffin Dip",
      "15-min Massage",
      "Nail Art Accent",
    ],
    popular: true,
  },
  {
    name: "Luxury",
    price: "UGX 120K",
    description: "The ultimate pampering session",
    features: [
      "Full Gel Extension Set",
      "Custom Nail Art Design",
      "Spa Pedicure (deluxe)",
      "30-min Full Massage",
      "Champagne Service",
      "Take-home Care Kit",
    ],
    popular: false,
  },
];

export default function PricingSection() {
  const sectionRef = useRef<HTMLElement>(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.from(sectionRef.current?.querySelectorAll(".pricing-card"), {
        y: 60,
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
      id="pricing"
      ref={sectionRef}
      className="relative py-24 sm:py-32 overflow-hidden"
      style={{ backgroundColor: "var(--muted)" }}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section header */}
        <div className="text-center max-w-2xl mx-auto mb-16">
          <p
            className="inline-block text-xs sm:text-sm uppercase tracking-[0.25em] mb-4 font-medium"
            style={{ color: "var(--primary)" }}
          >
            Pricing
          </p>
          <h2 className="text-3xl sm:text-4xl md:text-5xl font-heading font-bold leading-[1.15] mb-6">
            <SplitReveal
              type="words"
              stagger={0.04}
              duration={0.8}
              ease="power4.out"
            >
              Choose Your Experience
            </SplitReveal>
          </h2>
          <p className="text-base sm:text-lg opacity-70 leading-relaxed">
            Transparent pricing for every budget. Each package is crafted to
            deliver exceptional value.
          </p>
        </div>

        {/* Pricing Cards */}
        <div className="grid md:grid-cols-3 gap-6 max-w-5xl mx-auto">
          {PRICING.map((plan, index) => (
            <div
              key={index}
              className={`pricing-card relative flex flex-col rounded-2xl p-6 sm:p-8 transition-all duration-500 hover:-translate-y-2 ${
                plan.popular
                  ? "shadow-xl scale-[1.02] md:scale-105 z-10"
                  : "shadow-md"
              }`}
              style={{
                backgroundColor: plan.popular
                  ? "var(--surface)"
                  : "var(--surface)",
                border: plan.popular
                  ? "2px solid var(--primary)"
                  : "1px solid var(--border)",
              }}
            >
              {plan.popular && (
                <div
                  className="absolute -top-3 left-1/2 -translate-x-1/2 px-4 py-1 rounded-full text-xs font-medium text-white"
                  style={{ backgroundColor: "var(--primary)" }}
                >
                  Most Popular
                </div>
              )}

              <div className="mb-6">
                <h3
                  className="text-xl font-heading font-bold mb-2"
                  style={{ color: "var(--foreground)" }}
                >
                  {plan.name}
                </h3>
                <p className="text-sm opacity-60 mb-4">{plan.description}</p>
                <p
                  className="text-3xl sm:text-4xl font-heading font-bold"
                  style={{ color: "var(--primary)" }}
                >
                  {plan.price}
                </p>
              </div>

              <ul className="space-y-3 mb-8 flex-1">
                {plan.features.map((feature, i) => (
                  <li key={i} className="flex items-start gap-3 text-sm">
                    <Check
                      className="w-4 h-4 mt-0.5 shrink-0"
                      style={{ color: "var(--primary)" }}
                    />
                    <span className="opacity-75">{feature}</span>
                  </li>
                ))}
              </ul>

              <a
                href="https://wa.me/256755156536"
                target="_blank"
                rel="noopener noreferrer"
                className={`inline-flex items-center justify-center gap-2 px-6 py-3 text-sm font-medium rounded-full transition-all duration-300 hover:scale-105 ${
                  plan.popular
                    ? "text-white shadow-md hover:shadow-lg"
                    : "text-white"
                }`}
                style={{
                  backgroundColor: plan.popular
                    ? "var(--primary)"
                    : "var(--primary-dark)",
                }}
              >
                Book Now
              </a>
            </div>
          ))}
        </div>

        <p className="text-center text-xs opacity-50 mt-8">
          * Individual services available à la carte. Walk-ins welcome.
        </p>
      </div>
    </section>
  );
}
