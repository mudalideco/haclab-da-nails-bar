"use client";

import { useEffect, useRef } from "react";
import gsap from "gsap";
import ScrollTrigger from "gsap/ScrollTrigger";
import { SplitReveal } from "@/components/primitives/SplitReveal";
import { MapPin, Clock, Navigation } from "lucide-react";

gsap.registerPlugin(ScrollTrigger);

export default function LocationSection() {
  const sectionRef = useRef<HTMLElement>(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.from(sectionRef.current?.querySelectorAll(".location-stagger"), {
        y: 40,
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
      id="location"
      ref={sectionRef}
      className="relative py-24 sm:py-32 overflow-hidden"
      style={{ backgroundColor: "var(--muted)" }}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid lg:grid-cols-2 gap-12 lg:gap-16 items-center">
          {/* Map */}
          <div className="location-stagger relative aspect-[4/3] rounded-2xl overflow-hidden shadow-lg">
            <iframe
              src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3989.6525!2d32.5698!3d-0.3023!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x177dbc0f1a2b5b6f%3A0x1234567890abcdef!2sMakindye%2C%20Kampala!5e0!3m2!1sen!2sug!4v1"
              width="100%"
              height="100%"
              style={{ border: 0, position: "absolute", inset: 0 }}
              allowFullScreen
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
              title="Da Nails Bar Location - Mobutu Road, Makindye"
            />
          </div>

          {/* Info */}
          <div className="lg:pl-4">
            <p
              className="location-stagger inline-block text-xs sm:text-sm uppercase tracking-[0.25em] mb-4 font-medium"
              style={{ color: "var(--primary)" }}
            >
              Visit Us
            </p>
            <h2 className="location-stagger text-3xl sm:text-4xl md:text-5xl font-heading font-bold leading-[1.15] mb-6">
              <SplitReveal
                type="words"
                stagger={0.04}
                duration={0.8}
                ease="power4.out"
              >
                Find Us in Makindye
              </SplitReveal>
            </h2>

            <div className="location-stagger space-y-5 mb-8">
              <div className="flex items-start gap-4">
                <MapPin
                  className="w-5 h-5 mt-1 shrink-0"
                  style={{ color: "var(--primary)" }}
                />
                <div>
                  <p className="font-heading font-bold text-sm mb-1">
                    Address
                  </p>
                  <p className="text-sm opacity-70">
                    Mobutu Road, Makindye
                    <br />
                    Kampala, Uganda
                  </p>
                </div>
              </div>
              <div className="flex items-start gap-4">
                <Clock
                  className="w-5 h-5 mt-1 shrink-0"
                  style={{ color: "var(--primary)" }}
                />
                <div>
                  <p className="font-heading font-bold text-sm mb-1">
                    Opening Hours
                  </p>
                  <p className="text-sm opacity-70">
                    Monday – Sunday: 9:00 AM – 9:00 PM
                  </p>
                </div>
              </div>
              <div className="flex items-start gap-4">
                <Navigation
                  className="w-5 h-5 mt-1 shrink-0"
                  style={{ color: "var(--primary)" }}
                />
                <div>
                  <p className="font-heading font-bold text-sm mb-1">
                    Landmark
                  </p>
                  <p className="text-sm opacity-70">
                    Opposite Centenary Park, near Makindye Roundabout
                  </p>
                </div>
              </div>
            </div>

            <div className="location-stagger flex flex-wrap gap-3">
              <a
                href="https://maps.google.com/?q=Da+Nails+Bar+Mobutu+Road+Makindye+Kampala"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 px-6 py-3 text-sm font-medium text-white rounded-full transition-all duration-300 hover:scale-105"
                style={{ backgroundColor: "var(--primary)" }}
              >
                <Navigation className="w-4 h-4" />
                Get Directions
              </a>
              <a
                href="https://wa.me/256755156536"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 px-6 py-3 text-sm font-medium rounded-full transition-all duration-300 hover:scale-105"
                style={{
                  color: "var(--primary)",
                  border: "1px solid var(--primary)",
                }}
              >
                Call via WhatsApp
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
