"use client";

import { useEffect, useRef } from "react";
import gsap from "gsap";
import ScrollTrigger from "gsap/ScrollTrigger";
import { SplitReveal } from "@/components/primitives/SplitReveal";
import {
  ShieldCheck,
  Sparkles,
  Clock,
  HeartHandshake,
  Award,
  Wifi,
} from "lucide-react";

gsap.registerPlugin(ScrollTrigger);

const REASONS = [
  {
    icon: ShieldCheck,
    title: "Immaculate Hygiene",
    description:
      "Every tool is sterilized, every station sanitized. Your health and safety are our non-negotiable priority.",
  },
  {
    icon: Sparkles,
    title: "Premium Products",
    description:
      "We use only top-tier international brands for longer-lasting, healthier nails and skin.",
  },
  {
    icon: Clock,
    title: "Flexible Hours",
    description:
      "Open daily from 9am to 9pm — including weekends. Walk-ins always welcome.",
  },
  {
    icon: HeartHandshake,
    title: "Personalized Service",
    description:
      "Every appointment is tailored to your style, nail type, and preferences. You're never just a number.",
  },
  {
    icon: Award,
    title: "Skilled Artists",
    description:
      "Our team trains continuously on the latest techniques and trends — from cat-eye gels to chrome finishes.",
  },
  {
    icon: Wifi,
    title: "Relaxing Ambiance",
    description:
      "Free Wi-Fi, curated playlists, and a calming atmosphere. Your nail session becomes a mini escape.",
  },
];

export default function WhyChooseSection() {
  const sectionRef = useRef<HTMLElement>(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.from(sectionRef.current?.querySelectorAll(".reason-card"), {
        y: 40,
        opacity: 0,
        duration: 0.6,
        stagger: 0.08,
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
      id="why-us"
      ref={sectionRef}
      className="relative py-24 sm:py-32 overflow-hidden"
      style={{ backgroundColor: "var(--muted)" }}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid lg:grid-cols-2 gap-12 lg:gap-16 items-start">
          {/* Left content */}
          <div>
            <p
              className="inline-block text-xs sm:text-sm uppercase tracking-[0.25em] mb-4 font-medium"
              style={{ color: "var(--primary)" }}
            >
              Why Da Nails Bar
            </p>
            <h2 className="text-3xl sm:text-4xl md:text-5xl font-heading font-bold leading-[1.15] mb-6">
              <SplitReveal
                type="words"
                stagger={0.04}
                duration={0.8}
                ease="power4.out"
              >
                More Than a Manicure
              </SplitReveal>
            </h2>
            <p className="text-base sm:text-lg opacity-70 leading-relaxed mb-8">
              We don&apos;t just do nails — we create experiences. Here&apos;s
              what sets Da Nails Bar apart from every other salon in Kampala.
            </p>

            {/* Stats */}
            <div className="grid grid-cols-2 gap-6 mt-8">
              <div
                className="p-4 rounded-xl text-center"
                style={{ backgroundColor: "var(--surface)" }}
              >
                <p
                  className="text-2xl sm:text-3xl font-heading font-bold"
                  style={{ color: "var(--primary)" }}
                >
                  98%
                </p>
                <p className="text-xs opacity-60 mt-1">Client Satisfaction</p>
              </div>
              <div
                className="p-4 rounded-xl text-center"
                style={{ backgroundColor: "var(--surface)" }}
              >
                <p
                  className="text-2xl sm:text-3xl font-heading font-bold"
                  style={{ color: "var(--primary)" }}
                >
                  4.9★
                </p>
                <p className="text-xs opacity-60 mt-1">Average Rating</p>
              </div>
            </div>
          </div>

          {/* Right - Reason cards */}
          <div className="grid sm:grid-cols-2 gap-4">
            {REASONS.map((reason, index) => {
              const Icon = reason.icon;
              return (
                <div
                  key={index}
                  className="reason-card flex gap-4 p-5 rounded-xl transition-all duration-300 hover:-translate-y-1"
                  style={{ backgroundColor: "var(--surface)" }}
                >
                  <div
                    className="w-10 h-10 rounded-lg flex items-center justify-center shrink-0 mt-0.5"
                    style={{
                      backgroundColor: "var(--muted)",
                      color: "var(--primary)",
                    }}
                  >
                    <Icon className="w-5 h-5" />
                  </div>
                  <div>
                    <h3 className="font-heading font-bold text-sm sm:text-base mb-1">
                      {reason.title}
                    </h3>
                    <p className="text-xs sm:text-sm opacity-65 leading-relaxed">
                      {reason.description}
                    </p>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
