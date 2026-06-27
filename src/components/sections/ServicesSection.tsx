"use client";

import { useEffect, useRef } from "react";
import gsap from "gsap";
import ScrollTrigger from "gsap/ScrollTrigger";
import { SplitReveal } from "@/components/primitives/SplitReveal";
import {
  Sparkles,
  Droplets,
  Palette,
  Heart,
  Shield,
  Stars,
} from "lucide-react";

gsap.registerPlugin(ScrollTrigger);

const SERVICES = [
  {
    icon: Sparkles,
    title: "Classic Manicure",
    description:
      "Nail shaping, cuticle care, buffing, and your choice of premium polish for naturally beautiful hands.",
    price: "UGX 35,000",
  },
  {
    icon: Droplets,
    title: "Spa Pedicure",
    description:
      "A rejuvenating foot soak, exfoliation, massage, and perfect polish — the ultimate treat for your feet.",
    price: "UGX 45,000",
  },
  {
    icon: Palette,
    title: "Nail Art",
    description:
      "From minimalist accents to intricate hand-painted designs. Express your unique style with our artists.",
    price: "UGX 50,000+",
  },
  {
    icon: Heart,
    title: "Gel Extension",
    description:
      "Flawless gel extensions with durable structure and natural movement. Length and shape customized to you.",
    price: "UGX 80,000",
  },
  {
    icon: Shield,
    title: "Acrylic Set",
    description:
      "Strong, long-lasting acrylic enhancements with a flawless finish. Perfect for bold statement nails.",
    price: "UGX 70,000",
  },
  {
    icon: Stars,
    title: "Paraffin Treatment",
    description:
      "Deep moisturizing paraffin wax therapy for dry hands and feet. Leaves skin silky smooth.",
    price: "UGX 30,000",
  },
];

export default function ServicesSection() {
  const sectionRef = useRef<HTMLElement>(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.from(sectionRef.current?.querySelectorAll(".service-card"), {
        y: 50,
        opacity: 0,
        duration: 0.7,
        stagger: 0.1,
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
      id="services"
      ref={sectionRef}
      className="relative py-24 sm:py-32 overflow-hidden"
      style={{ backgroundColor: "var(--muted)" }}
    >
      {/* Decorative bg element */}
      <div
        className="absolute top-0 right-0 w-96 h-96 rounded-full opacity-[0.03] pointer-events-none"
        style={{
          backgroundColor: "var(--primary)",
          transform: "translate(30%, -30%)",
        }}
      />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section header */}
        <div className="text-center max-w-2xl mx-auto mb-16">
          <p
            className="inline-block text-xs sm:text-sm uppercase tracking-[0.25em] mb-4 font-medium"
            style={{ color: "var(--primary)" }}
          >
            Our Services
          </p>
          <h2 className="text-3xl sm:text-4xl md:text-5xl font-heading font-bold leading-[1.15] mb-6">
            <SplitReveal
              type="words"
              stagger={0.04}
              duration={0.8}
              ease="power4.out"
            >
              Premium Nail Care, Every Detail
            </SplitReveal>
          </h2>
          <p className="text-base sm:text-lg opacity-70 leading-relaxed">
            From quick touch-ups to full transformations — every service is
            delivered with the highest standards of hygiene and artistry.
          </p>
        </div>

        {/* Services Grid - Bento layout */}
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {SERVICES.map((service, index) => {
            const Icon = service.icon;
            return (
              <div
                key={index}
                className="service-card group relative p-6 sm:p-8 rounded-2xl transition-all duration-500 hover:-translate-y-1"
                style={{ backgroundColor: "var(--surface)" }}
              >
                {/* Hover accent line */}
                <div
                  className="absolute top-0 left-6 right-6 h-0.5 rounded-full scale-x-0 group-hover:scale-x-100 transition-transform duration-500 origin-left"
                  style={{ backgroundColor: "var(--primary)" }}
                />

                <div
                  className="w-12 h-12 rounded-xl flex items-center justify-center mb-5 transition-colors duration-300"
                  style={{
                    backgroundColor: "var(--muted)",
                    color: "var(--primary)",
                  }}
                >
                  <Icon className="w-6 h-6" />
                </div>
                <h3
                  className="text-xl font-heading font-bold mb-3"
                  style={{ color: "var(--foreground)" }}
                >
                  {service.title}
                </h3>
                <p className="text-sm sm:text-base opacity-70 leading-relaxed mb-4">
                  {service.description}
                </p>
                <p
                  className="text-lg font-heading font-bold"
                  style={{ color: "var(--primary)" }}
                >
                  {service.price}
                </p>
              </div>
            );
          })}
        </div>

        {/* CTA */}
        <div className="text-center mt-12">
          <p className="text-sm opacity-60 mb-4">
            Prices may vary based on design complexity
          </p>
          <a
            href="https://wa.me/256755156536"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 px-8 py-4 text-base font-medium text-white rounded-full shadow-lg transition-all duration-300 hover:shadow-xl hover:scale-105"
            style={{ backgroundColor: "var(--primary)" }}
          >
            Book a Service
          </a>
        </div>
      </div>
    </section>
  );
}
