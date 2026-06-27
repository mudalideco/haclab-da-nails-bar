"use client";

import { useState, useRef, useEffect } from "react";
import gsap from "gsap";
import ScrollTrigger from "gsap/ScrollTrigger";
import { SplitReveal } from "@/components/primitives/SplitReveal";
import { Calendar, Clock, Send } from "lucide-react";

gsap.registerPlugin(ScrollTrigger);

const SERVICES_LIST = [
  "Classic Manicure",
  "Spa Pedicure",
  "Nail Art",
  "Gel Extension",
  "Acrylic Set",
  "Paraffin Treatment",
  "Signature Package",
  "Luxury Package",
];

export default function BookingSection() {
  const sectionRef = useRef<HTMLElement>(null);
  const [formData, setFormData] = useState({
    name: "",
    phone: "",
    service: "",
    date: "",
    time: "",
    message: "",
  });
  const [submitted, setSubmitted] = useState(false);
  const [error, setError] = useState("");

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.from(sectionRef.current?.querySelectorAll(".booking-stagger"), {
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

  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>
  ) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!formData.name || !formData.phone) {
      setError("Please fill in your name and phone number.");
      return;
    }
    setError("");
    setSubmitted(true);

    // Redirect to WhatsApp with pre-filled message
    const message = `Hi Da Nails Bar! I'd like to book an appointment:
Name: ${formData.name}
Phone: ${formData.phone}
Service: ${formData.service || "Not specified"}
Date: ${formData.date || "Not specified"}
Time: ${formData.time || "Not specified"}
Message: ${formData.message || "N/A"}`;

    window.open(
      `https://wa.me/256755156536?text=${encodeURIComponent(message)}`,
      "_blank"
    );
  };

  return (
    <section
      id="booking"
      ref={sectionRef}
      className="relative py-24 sm:py-32 overflow-hidden"
      style={{ backgroundColor: "var(--muted)" }}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid lg:grid-cols-2 gap-12 lg:gap-16 items-start max-w-5xl mx-auto">
          {/* Left - Info */}
          <div>
            <p
              className="booking-stagger inline-block text-xs sm:text-sm uppercase tracking-[0.25em] mb-4 font-medium"
              style={{ color: "var(--primary)" }}
            >
              Book Now
            </p>
            <h2 className="booking-stagger text-3xl sm:text-4xl md:text-5xl font-heading font-bold leading-[1.15] mb-6">
              <SplitReveal
                type="words"
                stagger={0.04}
                duration={0.8}
                ease="power4.out"
              >
                Reserve Your Session
              </SplitReveal>
            </h2>
            <p className="booking-stagger text-base sm:text-lg opacity-70 leading-relaxed mb-8">
              Ready to treat yourself? Fill out the form and we&apos;ll confirm
              your appointment on WhatsApp. Walk-ins also welcome!
            </p>

            <div className="booking-stagger space-y-4">
              <div className="flex items-center gap-4">
                <div
                  className="w-12 h-12 rounded-xl flex items-center justify-center shrink-0"
                  style={{
                    backgroundColor: "var(--surface)",
                    color: "var(--primary)",
                  }}
                >
                  <Clock className="w-5 h-5" />
                </div>
                <div>
                  <p className="font-heading font-bold text-sm">
                    Opening Hours
                  </p>
                  <p className="text-sm opacity-65">
                    Monday – Sunday: 9:00 AM – 9:00 PM
                  </p>
                </div>
              </div>
              <div className="flex items-center gap-4">
                <div
                  className="w-12 h-12 rounded-xl flex items-center justify-center shrink-0"
                  style={{
                    backgroundColor: "var(--surface)",
                    color: "var(--primary)",
                  }}
                >
                  <Calendar className="w-5 h-5" />
                </div>
                <div>
                  <p className="font-heading font-bold text-sm">
                    Walk-ins Welcome
                  </p>
                  <p className="text-sm opacity-65">
                    No appointment? No problem. Just drop by!
                  </p>
                </div>
              </div>
            </div>
          </div>

          {/* Right - Form */}
          <div
            className="booking-stagger p-6 sm:p-8 rounded-2xl shadow-lg"
            style={{ backgroundColor: "var(--surface)" }}
          >
            {submitted ? (
              <div className="text-center py-10">
                <div
                  className="w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-4"
                  style={{ backgroundColor: "var(--muted)" }}
                >
                  <Send
                    className="w-8 h-8"
                    style={{ color: "var(--primary)" }}
                  />
                </div>
                <h3 className="text-xl font-heading font-bold mb-2">
                  You&apos;re being redirected!
                </h3>
                <p className="text-sm opacity-70">
                  We&apos;re opening WhatsApp with your booking details.
                </p>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="space-y-4">
                <div className="grid sm:grid-cols-2 gap-4">
                  <div>
                    <label
                      className="block text-sm font-medium mb-1.5"
                      style={{ color: "var(--foreground)" }}
                    >
                      Your Name *
                    </label>
                    <input
                      type="text"
                      name="name"
                      value={formData.name}
                      onChange={handleChange}
                      placeholder="e.g. Mary N."
                      className="w-full px-4 py-3 rounded-xl text-sm transition-all duration-200 focus:outline-none focus:ring-2"
                      style={{
                        backgroundColor: "var(--muted)",
                        color: "var(--foreground)",
                        border: "1px solid var(--border)",
                      }}
                      required
                    />
                  </div>
                  <div>
                    <label
                      className="block text-sm font-medium mb-1.5"
                      style={{ color: "var(--foreground)" }}
                    >
                      Phone Number *
                    </label>
                    <input
                      type="tel"
                      name="phone"
                      value={formData.phone}
                      onChange={handleChange}
                      placeholder="e.g. 0755 156 536"
                      className="w-full px-4 py-3 rounded-xl text-sm transition-all duration-200 focus:outline-none focus:ring-2"
                      style={{
                        backgroundColor: "var(--muted)",
                        color: "var(--foreground)",
                        border: "1px solid var(--border)",
                      }}
                      required
                    />
                  </div>
                </div>

                <div>
                  <label
                    className="block text-sm font-medium mb-1.5"
                    style={{ color: "var(--foreground)" }}
                  >
                    Service
                  </label>
                  <select
                    name="service"
                    value={formData.service}
                    onChange={handleChange}
                    className="w-full px-4 py-3 rounded-xl text-sm transition-all duration-200 focus:outline-none focus:ring-2"
                    style={{
                      backgroundColor: "var(--muted)",
                      color: "var(--foreground)",
                      border: "1px solid var(--border)",
                    }}
                  >
                    <option value="">Select a service</option>
                    {SERVICES_LIST.map((s) => (
                      <option key={s} value={s}>
                        {s}
                      </option>
                    ))}
                  </select>
                </div>

                <div className="grid sm:grid-cols-2 gap-4">
                  <div>
                    <label
                      className="block text-sm font-medium mb-1.5"
                      style={{ color: "var(--foreground)" }}
                    >
                      Preferred Date
                    </label>
                    <input
                      type="date"
                      name="date"
                      value={formData.date}
                      onChange={handleChange}
                      className="w-full px-4 py-3 rounded-xl text-sm transition-all duration-200 focus:outline-none focus:ring-2"
                      style={{
                        backgroundColor: "var(--muted)",
                        color: "var(--foreground)",
                        border: "1px solid var(--border)",
                      }}
                    />
                  </div>
                  <div>
                    <label
                      className="block text-sm font-medium mb-1.5"
                      style={{ color: "var(--foreground)" }}
                    >
                      Preferred Time
                    </label>
                    <input
                      type="time"
                      name="time"
                      value={formData.time}
                      onChange={handleChange}
                      className="w-full px-4 py-3 rounded-xl text-sm transition-all duration-200 focus:outline-none focus:ring-2"
                      style={{
                        backgroundColor: "var(--muted)",
                        color: "var(--foreground)",
                        border: "1px solid var(--border)",
                      }}
                    />
                  </div>
                </div>

                <div>
                  <label
                    className="block text-sm font-medium mb-1.5"
                    style={{ color: "var(--foreground)" }}
                  >
                    Special Requests
                  </label>
                  <textarea
                    name="message"
                    value={formData.message}
                    onChange={handleChange}
                    rows={3}
                    placeholder="Any design ideas or preferences..."
                    className="w-full px-4 py-3 rounded-xl text-sm transition-all duration-200 focus:outline-none focus:ring-2 resize-none"
                    style={{
                      backgroundColor: "var(--muted)",
                      color: "var(--foreground)",
                      border: "1px solid var(--border)",
                    }}
                  />
                </div>

                {error && (
                  <p className="text-sm" style={{ color: "var(--accent)" }}>
                    {error}
                  </p>
                )}

                <button
                  type="submit"
                  className="w-full inline-flex items-center justify-center gap-2 px-6 py-3.5 text-sm font-medium text-white rounded-full transition-all duration-300 hover:scale-[1.02] shadow-md"
                  style={{ backgroundColor: "var(--primary)" }}
                >
                  <Send className="w-4 h-4" />
                  Book via WhatsApp
                </button>

                <p className="text-xs text-center opacity-50">
                  We&apos;ll redirect you to WhatsApp to confirm your booking.
                </p>
              </form>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
