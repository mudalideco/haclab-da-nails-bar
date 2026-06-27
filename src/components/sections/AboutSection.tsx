"use client";

import { useEffect, useRef } from "react";
import gsap from "gsap";
import ScrollTrigger from "gsap/ScrollTrigger";
import { SplitReveal } from "@/components/primitives/SplitReveal";

gsap.registerPlugin(ScrollTrigger);

const ABOUT_IMAGE =
  "https://images.unsplash.com/photo-1522337360788-8b13dee7a37e?w=700&q=80";
const ABOUT_IMAGE2 =
  "https://images.unsplash.com/photo-1560066984-138dadb4c035?w=500&q=80";

export default function AboutSection() {
  const sectionRef = useRef<HTMLElement>(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.from(sectionRef.current?.querySelectorAll(".about-stagger"), {
        y: 50,
        opacity: 0,
        duration: 0.9,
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
      id="about"
      ref={sectionRef}
      className="relative py-24 sm:py-32 overflow-hidden"
      style={{ backgroundColor: "var(--background)" }}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid lg:grid-cols-2 gap-12 lg:gap-16 items-center">
          {/* Images */}
          <div className="relative">
            <div className="about-stagger relative aspect-[4/5] rounded-2xl overflow-hidden shadow-xl">
              <div
                className="w-full h-full bg-cover bg-center"
                style={{ backgroundImage: `url(${ABOUT_IMAGE})` }}
              />
              <div
                className="absolute inset-0"
                style={{
                  background:
                    "linear-gradient(135deg, var(--primary)/10, transparent)",
                }}
              />
            </div>
            <div
              className="about-stagger absolute -bottom-6 -right-6 w-40 h-48 sm:w-48 sm:h-56 rounded-2xl overflow-hidden shadow-lg"
              style={{ border: "4px solid var(--surface)" }}
            >
              <div
                className="w-full h-full bg-cover bg-center"
                style={{ backgroundImage: `url(${ABOUT_IMAGE2})` }}
              />
            </div>
            {/* Decorative dots */}
            <div className="absolute -top-4 -left-4 w-24 h-24 opacity-20">
              <div className="grid grid-cols-4 gap-3">
                {Array.from({ length: 16 }).map((_, i) => (
                  <div
                    key={i}
                    className="w-2 h-2 rounded-full"
                    style={{ backgroundColor: "var(--primary)" }}
                  />
                ))}
              </div>
            </div>
          </div>

          {/* Content */}
          <div className="lg:pl-4">
            <p
              className="about-stagger inline-block text-xs sm:text-sm uppercase tracking-[0.25em] mb-4 font-medium"
              style={{ color: "var(--primary)" }}
            >
              About Us
            </p>

            <h2 className="about-stagger text-3xl sm:text-4xl md:text-5xl font-heading font-bold leading-[1.15] mb-6">
              <SplitReveal
                type="words"
                stagger={0.04}
                duration={0.8}
                ease="power4.out"
              >
                Where Every Nail Tells a Story
              </SplitReveal>
            </h2>

            <div className="about-stagger space-y-5 mb-8">
              <p className="text-base sm:text-lg leading-relaxed opacity-80">
                Nestled in the heart of Makindye on Mobutu Road, Da Nails Bar
                brings together Kampala&apos;s most talented nail artists under one
                elegant roof. We believe your hands and feet deserve the same
                attention as any fashion statement.
              </p>
              <p className="text-base sm:text-lg leading-relaxed opacity-80">
                From trending gel designs to soothing spa pedicures, every
                service at Da Nails Bar is delivered with precision,
                premium products, and genuine warmth. Our salon is a
                sanctuary where you unwind, connect, and leave feeling
                polished — inside and out.
              </p>
            </div>

            <div className="about-stagger grid grid-cols-3 gap-6 sm:gap-8 py-6 border-t border-b"
              style={{ borderColor: "var(--border)" }}
            >
              <div>
                <p className="text-2xl sm:text-3xl font-heading font-bold"
                  style={{ color: "var(--primary)" }}
                >
                  3+
                </p>
                <p className="text-xs sm:text-sm opacity-60 mt-1">Years of Excellence</p>
              </div>
              <div>
                <p className="text-2xl sm:text-3xl font-heading font-bold"
                  style={{ color: "var(--primary)" }}
                >
                  500+
                </p>
                <p className="text-xs sm:text-sm opacity-60 mt-1">Happy Clients</p>
              </div>
              <div>
                <p className="text-2xl sm:text-3xl font-heading font-bold"
                  style={{ color: "var(--primary)" }}
                >
                  50+
                </p>
                <p className="text-xs sm:text-sm opacity-60 mt-1">Nail Art Designs</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
