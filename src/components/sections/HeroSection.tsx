"use client";

import { useRef, useEffect } from "react";
import gsap from "gsap";
import ScrollTrigger from "gsap/ScrollTrigger";
import { SplitReveal } from "@/components/primitives/SplitReveal";
import { MagneticButton } from "@/components/primitives/MagneticButton";

gsap.registerPlugin(ScrollTrigger);

const HERO_IMAGES = [
  "https://images.unsplash.com/photo-1604654894610-df63bc536371?w=800&q=80",
  "https://images.unsplash.com/photo-1610992015732-2449b76344bc?w=800&q=80",
  "https://images.unsplash.com/photo-1607779097040-26e80aa78e66?w=800&q=80",
];

export default function HeroSection() {
  const sectionRef = useRef<HTMLElement>(null);
  const bgRef = useRef<HTMLDivElement>(null);
  const contentRef = useRef<HTMLDivElement>(null);
  const imageRef = useRef<HTMLDivElement>(null);
  const overlayRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      // Parallax background
      gsap.to(bgRef.current, {
        scale: 1.1,
        ease: "none",
        scrollTrigger: {
          trigger: sectionRef.current,
          start: "top top",
          end: "bottom top",
          scrub: 1.5,
        },
      });

      // Reveal overlay
      gsap.to(overlayRef.current, {
        opacity: 0,
        duration: 1.5,
        delay: 0.3,
        ease: "power3.out",
      });

      // Content fade up
      gsap.from(contentRef.current?.querySelectorAll(".hero-stagger"), {
        y: 60,
        opacity: 0,
        duration: 1.0,
        stagger: 0.15,
        ease: "power4.out",
        delay: 0.6,
      });

      // Image float animation
      gsap.to(imageRef.current, {
        y: -20,
        duration: 3,
        ease: "sine.inOut",
        yoyo: true,
        repeat: -1,
      });
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  return (
    <section
      id="home"
      ref={sectionRef}
      className="relative min-h-screen flex items-center justify-center overflow-hidden"
    >
      {/* Background Image with Parallax */}
      <div ref={bgRef} className="absolute inset-0">
        <div
          className="absolute inset-0 bg-cover bg-center"
          style={{
            backgroundImage: `url(${HERO_IMAGES[0]})`,
          }}
        />
        {/* Gradient overlays */}
        <div className="absolute inset-0 bg-gradient-to-b from-black/40 via-black/25 to-black/60" />
        <div className="absolute inset-0 bg-gradient-to-r from-[var(--accent)]/20 to-transparent" />
      </div>

      {/* Reveal overlay */}
      <div
        ref={overlayRef}
        className="absolute inset-0 z-10"
        style={{ backgroundColor: "var(--background)" }}
      />

      {/* Decorative floating image */}
      <div
        ref={imageRef}
        className="absolute right-[5%] bottom-[15%] w-40 h-56 sm:w-56 sm:h-72 rounded-2xl overflow-hidden shadow-2xl hidden lg:block z-10"
        style={{ border: "3px solid var(--secondary)" }}
      >
        <div
          className="w-full h-full bg-cover bg-center"
          style={{ backgroundImage: `url(${HERO_IMAGES[1]})` }}
        />
      </div>

      {/* Content */}
      <div
        ref={contentRef}
        className="relative z-20 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center lg:text-left w-full"
      >
        <div className="max-w-3xl mx-auto lg:mx-0">
          <p className="hero-stagger inline-block text-xs sm:text-sm uppercase tracking-[0.25em] mb-4 text-white/80 font-medium">
            Makindye, Kampala — Open Daily 9am–9pm
          </p>

          <h1 className="hero-stagger text-5xl sm:text-6xl md:text-7xl lg:text-8xl font-heading font-bold leading-[1.05] mb-6 text-white">
            <SplitReveal
              type="chars"
              stagger={0.04}
              duration={1.0}
              ease="power4.out"
              className="text-white"
            >
              Your Nails, Your Statement
            </SplitReveal>
          </h1>

          <p className="hero-stagger text-lg sm:text-xl text-white/80 max-w-xl mx-auto lg:mx-0 mb-10 leading-relaxed">
            Kampala&apos;s premier nail destination — where precision meets
            artistry. From classic manicures to bespoke nail art, every detail
            is crafted to perfection.
          </p>

          <div className="hero-stagger flex flex-col sm:flex-row items-center gap-4 justify-center lg:justify-start">
            <MagneticButton>
              <a
                href="https://wa.me/256755156536"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 px-8 py-4 text-base font-medium text-white rounded-full shadow-lg transition-all duration-300 hover:shadow-xl hover:scale-105"
                style={{ backgroundColor: "var(--primary)" }}
              >
                Book Appointment
              </a>
            </MagneticButton>
            <a
              href="#services"
              className="inline-flex items-center gap-2 px-8 py-4 text-base font-medium text-white/90 border border-white/30 rounded-full transition-all duration-300 hover:bg-white/10 hover:border-white/50"
            >
              Explore Services
            </a>
          </div>

          {/* Trust indicators */}
          <div className="hero-stagger mt-12 flex items-center gap-6 sm:gap-10 justify-center lg:justify-start text-white/60 text-sm">
            <div className="flex items-center gap-2">
              <span className="text-[var(--secondary)]">✦</span>
              <span>500+ Clients</span>
            </div>
            <div className="flex items-center gap-2">
              <span className="text-[var(--secondary)]">✦</span>
              <span>4.9 ★ Rating</span>
            </div>
            <div className="flex items-center gap-2">
              <span className="text-[var(--secondary)]">✦</span>
              <span>Daily Walk-ins</span>
            </div>
          </div>
        </div>
      </div>

      {/* Bottom gradient fade */}
      <div className="absolute bottom-0 left-0 right-0 h-32 bg-gradient-to-t from-[var(--background)] to-transparent z-10" />
    </section>
  );
}
