"use client";

import { useEffect, useRef } from "react";
import gsap from "gsap";
import ScrollTrigger from "gsap/ScrollTrigger";
import { SplitReveal } from "@/components/primitives/SplitReveal";
import { Star, Quote } from "lucide-react";

gsap.registerPlugin(ScrollTrigger);

const TESTIMONIALS = [
  {
    name: "Martha N.",
    text: "Da Nails Bar is hands down the best salon in Kampala. The attention to detail, the cleanliness, the friendly staff — I won't go anywhere else. My gel extensions lasted 4 weeks!",
    rating: 5,
    service: "Gel Extension Set",
  },
  {
    name: "Priscilla K.",
    text: "I brought a photo of a design I wanted and the artist recreated it perfectly — even better than the reference! Such talent. The spa pedicure was divine too.",
    rating: 5,
    service: "Custom Nail Art",
  },
  {
    name: "Esther M.",
    text: "Convenient location on Mobutu Road, lovely ambiance, and they always fit me in even without an appointment. The paraffin treatment is a must-try!",
    rating: 5,
    service: "Paraffin Treatment",
  },
  {
    name: "Brenda L.",
    text: "After trying several salons around Kampala, I finally found my forever spot. The Signature package is incredible value — gel on both hands and feet plus a massage? Yes please!",
    rating: 5,
    service: "Signature Package",
  },
];

export default function TestimonialsSection() {
  const sectionRef = useRef<HTMLElement>(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.from(sectionRef.current?.querySelectorAll(".testimonial-card"), {
        y: 50,
        opacity: 0,
        duration: 0.7,
        stagger: 0.12,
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
      id="testimonials"
      ref={sectionRef}
      className="relative py-24 sm:py-32 overflow-hidden"
      style={{ backgroundColor: "var(--background)" }}
    >
      {/* Decorative element */}
      <div
        className="absolute bottom-0 left-0 w-72 h-72 rounded-full opacity-[0.02] pointer-events-none"
        style={{
          backgroundColor: "var(--primary)",
          transform: "translate(-30%, 30%)",
        }}
      />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section header */}
        <div className="text-center max-w-2xl mx-auto mb-16">
          <p
            className="inline-block text-xs sm:text-sm uppercase tracking-[0.25em] mb-4 font-medium"
            style={{ color: "var(--primary)" }}
          >
            Testimonials
          </p>
          <h2 className="text-3xl sm:text-4xl md:text-5xl font-heading font-bold leading-[1.15] mb-6">
            <SplitReveal
              type="words"
              stagger={0.04}
              duration={0.8}
              ease="power4.out"
            >
              What Our Clients Say
            </SplitReveal>
          </h2>
          <p className="text-base sm:text-lg opacity-70 leading-relaxed">
            Real reviews from real clients who trust us with their nails.
          </p>
        </div>

        {/* Testimonials Grid */}
        <div className="grid sm:grid-cols-2 gap-6 max-w-4xl mx-auto">
          {TESTIMONIALS.map((t, index) => (
            <div
              key={index}
              className="testimonial-card relative p-6 sm:p-8 rounded-2xl"
              style={{ backgroundColor: "var(--muted)" }}
            >
              <Quote
                className="absolute top-4 right-4 w-8 h-8 opacity-10"
                style={{ color: "var(--primary)" }}
              />

              {/* Stars */}
              <div className="flex gap-1 mb-4">
                {Array.from({ length: t.rating }).map((_, i) => (
                  <Star
                    key={i}
                    className="w-4 h-4 fill-current"
                    style={{ color: "var(--secondary)" }}
                  />
                ))}
              </div>

              <p className="text-sm sm:text-base leading-relaxed opacity-80 mb-6 italic">
                &ldquo;{t.text}&rdquo;
              </p>

              <div className="flex items-center justify-between">
                <div>
                  <p className="font-heading font-bold text-sm">{t.name}</p>
                  <p
                    className="text-xs mt-0.5"
                    style={{ color: "var(--primary)" }}
                  >
                    {t.service}
                  </p>
                </div>
                <div
                  className="text-3xl opacity-10 font-heading"
                  style={{ color: "var(--primary)" }}
                >
                  &rdquo;
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Google Review CTA */}
        <div className="text-center mt-10">
          <p className="text-sm opacity-60">
            Average rating:{" "}
            <span
              className="font-bold"
              style={{ color: "var(--secondary)" }}
            >
              4.9 ★
            </span>{" "}
            from 100+ reviews
          </p>
        </div>
      </div>
    </section>
  );
}
