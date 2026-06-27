"use client";

import { useEffect, useRef } from "react";
import gsap from "gsap";
import ScrollTrigger from "gsap/ScrollTrigger";
import { SplitReveal } from "@/components/primitives/SplitReveal";

gsap.registerPlugin(ScrollTrigger);

const TEAM = [
  {
    name: "Grace Nakato",
    role: "Founder & Lead Nail Artist",
    bio: "With over 8 years of experience, Grace brings her passion for nail artistry and eye for detail to every client.",
    image:
      "https://images.unsplash.com/photo-1580489944761-15a19d654956?w=400&q=80",
  },
  {
    name: "Aisha Namugga",
    role: "Senior Nail Technician",
    bio: "Aisha specializes in intricate gel extensions and 3D nail art, with a portfolio spanning over 1,000 designs.",
    image:
      "https://images.unsplash.com/photo-1594744803329-e58b31de8bf5?w=400&q=80",
  },
  {
    name: "Sarah Kintu",
    role: "Nail Art Specialist",
    bio: "Sarah's creative flair for hand-painted designs and trending styles makes her a client favorite for custom looks.",
    image:
      "https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?w=400&q=80",
  },
];

export default function TeamSection() {
  const sectionRef = useRef<HTMLElement>(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.from(sectionRef.current?.querySelectorAll(".team-card"), {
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
      id="team"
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
            Our Team
          </p>
          <h2 className="text-3xl sm:text-4xl md:text-5xl font-heading font-bold leading-[1.15] mb-6">
            <SplitReveal
              type="words"
              stagger={0.04}
              duration={0.8}
              ease="power4.out"
            >
              The Artists Behind the Art
            </SplitReveal>
          </h2>
          <p className="text-base sm:text-lg opacity-70 leading-relaxed">
            Meet the talented team that makes Da Nails Bar Kampala&apos;s
            go-to destination for exceptional nail care.
          </p>
        </div>

        {/* Team Grid */}
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-8 max-w-5xl mx-auto">
          {TEAM.map((member, index) => (
            <div
              key={index}
              className="team-card group text-center"
            >
              <div className="relative w-48 h-48 mx-auto mb-6 rounded-full overflow-hidden shadow-lg">
                <div
                  className="w-full h-full bg-cover bg-center transition-transform duration-500 group-hover:scale-110"
                  style={{ backgroundImage: `url(${member.image})` }}
                />
                <div
                  className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-300"
                  style={{
                    background:
                      "linear-gradient(to top, var(--primary)/30, transparent)",
                  }}
                />
              </div>
              <h3 className="text-xl font-heading font-bold mb-1">
                {member.name}
              </h3>
              <p
                className="text-sm font-medium mb-3"
                style={{ color: "var(--primary)" }}
              >
                {member.role}
              </p>
              <p className="text-sm opacity-65 leading-relaxed max-w-xs mx-auto">
                {member.bio}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
