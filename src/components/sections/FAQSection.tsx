"use client";

import { useState, useRef, useEffect } from "react";
import gsap from "gsap";
import ScrollTrigger from "gsap/ScrollTrigger";
import { SplitReveal } from "@/components/primitives/SplitReveal";
import { ChevronDown } from "lucide-react";

gsap.registerPlugin(ScrollTrigger);

const FAQS = [
  {
    q: "Do I need to book an appointment?",
    a: "Not at all! We welcome walk-ins every day from 9am to 9pm. However, if you want a specific time slot or have a complex design in mind, booking ahead is recommended to ensure we reserve an artist for you.",
  },
  {
    q: "How long does a typical service take?",
    a: "A classic manicure takes about 30–40 minutes, a spa pedicure 45–60 minutes, and gel or acrylic sets can take 1–2 hours depending on the design. We'll always give you a time estimate when you arrive.",
  },
  {
    q: "What products do you use?",
    a: "We use premium international brands for all our products — gels, polishes, acrylics, and skincare. Every product is selected for quality, durability, and safety.",
  },
  {
    q: "Do you offer nail art for special events?",
    a: "Absolutely! Bridal, party, graduation, or any special occasion — our artists specialize in custom designs. Bring your inspiration photos and we'll bring them to life.",
  },
  {
    q: "What is your hygiene protocol?",
    a: "We follow strict sterilization procedures. All tools are autoclave-sterilized, workstations are sanitized between clients, and our staff wears gloves for every service.",
  },
  {
    q: "Do you offer services for men?",
    a: "Yes! We welcome everyone. Our classic manicure and pedicure services are popular with male clients who appreciate well-groomed hands and feet.",
  },
  {
    q: "What payment methods do you accept?",
    a: "We accept mobile money (MTN, Airtel), cash, and bank transfers. Please ask about our latest payment options when booking.",
  },
  {
    q: "What if I need to cancel or reschedule?",
    a: "We understand life happens. Please give us at least 2 hours' notice if you need to cancel or reschedule so we can open the slot for another client.",
  },
];

export default function FAQSection() {
  const sectionRef = useRef<HTMLElement>(null);
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.from(sectionRef.current?.querySelectorAll(".faq-stagger"), {
        y: 30,
        opacity: 0,
        duration: 0.6,
        stagger: 0.06,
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
      id="faq"
      ref={sectionRef}
      className="relative py-24 sm:py-32 overflow-hidden"
      style={{ backgroundColor: "var(--background)" }}
    >
      <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section header */}
        <div className="text-center max-w-2xl mx-auto mb-16">
          <p
            className="inline-block text-xs sm:text-sm uppercase tracking-[0.25em] mb-4 font-medium"
            style={{ color: "var(--primary)" }}
          >
            FAQ
          </p>
          <h2 className="text-3xl sm:text-4xl md:text-5xl font-heading font-bold leading-[1.15] mb-6">
            <SplitReveal
              type="words"
              stagger={0.04}
              duration={0.8}
              ease="power4.out"
            >
              Got Questions?
            </SplitReveal>
          </h2>
          <p className="text-base sm:text-lg opacity-70 leading-relaxed">
            Everything you need to know before your visit.
          </p>
        </div>

        {/* FAQ Accordion */}
        <div className="space-y-3">
          {FAQS.map((faq, index) => (
            <div
              key={index}
              className="faq-stagger rounded-xl overflow-hidden transition-all duration-300"
              style={{
                backgroundColor: "var(--muted)",
              }}
            >
              <button
                className="w-full flex items-center justify-between gap-4 p-5 sm:p-6 text-left transition-colors duration-200"
                onClick={() =>
                  setOpenIndex(openIndex === index ? null : index)
                }
                aria-expanded={openIndex === index}
              >
                <span className="font-heading font-bold text-sm sm:text-base pr-4">
                  {faq.q}
                </span>
                <ChevronDown
                  className={`w-4 h-4 shrink-0 transition-transform duration-300 ${
                    openIndex === index ? "rotate-180" : ""
                  }`}
                  style={{ color: "var(--primary)" }}
                />
              </button>
              <div
                className={`transition-all duration-300 overflow-hidden ${
                  openIndex === index ? "max-h-96 pb-5 sm:pb-6" : "max-h-0"
                }`}
              >
                <p className="px-5 sm:px-6 text-sm sm:text-base opacity-75 leading-relaxed">
                  {faq.a}
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
