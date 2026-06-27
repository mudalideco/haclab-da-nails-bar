"use client";

import { useEffect, useRef } from "react";
import gsap from "gsap";
import ScrollTrigger from "gsap/ScrollTrigger";
import { SplitReveal } from "@/components/primitives/SplitReveal";
import { Send, MapPin, Clock, MessageCircle } from "lucide-react";

gsap.registerPlugin(ScrollTrigger);

export default function ContactSection() {
  const sectionRef = useRef<HTMLElement>(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.from(sectionRef.current?.querySelectorAll(".contact-stagger"), {
        y: 40,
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
      id="contact"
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
            Contact
          </p>
          <h2 className="text-3xl sm:text-4xl md:text-5xl font-heading font-bold leading-[1.15] mb-6">
            <SplitReveal
              type="words"
              stagger={0.04}
              duration={0.8}
              ease="power4.out"
            >
              Let&apos;s Get in Touch
            </SplitReveal>
          </h2>
          <p className="text-base sm:text-lg opacity-70 leading-relaxed">
            The easiest way to reach us is through WhatsApp. We typically
            respond within minutes.
          </p>
        </div>

        {/* Contact Cards */}
        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-4 max-w-4xl mx-auto mb-12">
          <div className="contact-stagger p-6 rounded-2xl text-center transition-all duration-300 hover:-translate-y-1"
            style={{ backgroundColor: "var(--muted)" }}
          >
            <div
              className="w-12 h-12 rounded-xl flex items-center justify-center mx-auto mb-4"
              style={{
                backgroundColor: "var(--surface)",
                color: "var(--primary)",
              }}
            >
              <MessageCircle className="w-5 h-5" />
            </div>
            <p className="font-heading font-bold text-sm mb-1">WhatsApp</p>
            <p className="text-sm opacity-65">+256 755 156 536</p>
            <a
              href="https://wa.me/256755156536"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-block mt-3 text-xs font-medium underline underline-offset-2"
              style={{ color: "var(--primary)" }}
            >
              Send Message
            </a>
          </div>

          <div className="contact-stagger p-6 rounded-2xl text-center transition-all duration-300 hover:-translate-y-1"
            style={{ backgroundColor: "var(--muted)" }}
          >
            <div
              className="w-12 h-12 rounded-xl flex items-center justify-center mx-auto mb-4"
              style={{
                backgroundColor: "var(--surface)",
                color: "var(--primary)",
              }}
            >
              <MapPin className="w-5 h-5" />
            </div>
            <p className="font-heading font-bold text-sm mb-1">Location</p>
            <p className="text-sm opacity-65">Mobutu Road, Makindye</p>
            <a
              href="https://maps.google.com/?q=Da+Nails+Bar+Mobutu+Road+Makindye"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-block mt-3 text-xs font-medium underline underline-offset-2"
              style={{ color: "var(--primary)" }}
            >
              Get Directions
            </a>
          </div>

          <div className="contact-stagger p-6 rounded-2xl text-center transition-all duration-300 hover:-translate-y-1"
            style={{ backgroundColor: "var(--muted)" }}
          >
            <div
              className="w-12 h-12 rounded-xl flex items-center justify-center mx-auto mb-4"
              style={{
                backgroundColor: "var(--surface)",
                color: "var(--primary)",
              }}
            >
              <Clock className="w-5 h-5" />
            </div>
            <p className="font-heading font-bold text-sm mb-1">Hours</p>
            <p className="text-sm opacity-65">9:00 AM – 9:00 PM</p>
            <p className="text-xs opacity-50 mt-1">Daily, including weekends</p>
          </div>

          <div className="contact-stagger p-6 rounded-2xl text-center transition-all duration-300 hover:-translate-y-1"
            style={{ backgroundColor: "var(--muted)" }}
          >
            <div
              className="w-12 h-12 rounded-xl flex items-center justify-center mx-auto mb-4"
              style={{
                backgroundColor: "var(--surface)",
                color: "var(--primary)",
              }}
            >
              <Send className="w-5 h-5" />
            </div>
            <p className="font-heading font-bold text-sm mb-1">Walk-ins</p>
            <p className="text-sm opacity-65">Always Welcome</p>
            <p className="text-xs opacity-50 mt-1">No appointment needed</p>
          </div>
        </div>

        {/* Big CTA */}
        <div className="contact-stagger text-center">
          <a
            href="https://wa.me/256755156536"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-3 px-10 py-5 text-lg font-medium text-white rounded-full shadow-xl transition-all duration-300 hover:scale-105 hover:shadow-2xl"
            style={{ backgroundColor: "var(--primary)" }}
          >
            <MessageCircle className="w-6 h-6" />
            Chat with Us on WhatsApp
          </a>
          <p className="text-xs opacity-50 mt-4">
            We typically respond within 5–10 minutes during business hours
          </p>
        </div>
      </div>
    </section>
  );
}
