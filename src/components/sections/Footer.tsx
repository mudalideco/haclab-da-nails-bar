import { MessageCircle, MapPin } from "lucide-react";

export default function Footer() {
  return (
    <footer
      className="relative pt-20 pb-8 overflow-hidden"
      style={{ backgroundColor: "var(--foreground)", color: "var(--muted)" }}
    >
      {/* Decorative top line */}
      <div
        className="absolute top-0 left-0 right-0 h-1"
        style={{
          background:
            "linear-gradient(90deg, var(--primary), var(--secondary), var(--primary))",
        }}
      />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-10 mb-12">
          {/* Brand */}
          <div className="lg:col-span-1">
            <p className="text-2xl font-heading font-bold mb-4">
              <span style={{ color: "var(--primary)" }}>Da Nails</span>{" "}
              <span style={{ color: "var(--secondary)" }}>Bar</span>
            </p>
            <p className="text-sm opacity-60 leading-relaxed mb-6">
              Kampala&apos;s premier nail salon — where artistry meets
              elegance. Open daily from 9am to 9pm on Mobutu Road, Makindye.
            </p>
            <a
              href="https://wa.me/256755156536"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 px-5 py-2.5 text-sm font-medium rounded-full transition-all duration-300 hover:opacity-90"
              style={{
                backgroundColor: "var(--primary)",
                color: "white",
              }}
            >
              <MessageCircle className="w-4 h-4" />
              WhatsApp Us
            </a>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="font-heading font-bold text-sm mb-5 uppercase tracking-wider opacity-80">
              Quick Links
            </h4>
            <ul className="space-y-3">
              {[
                { label: "Services", href: "#services" },
                { label: "Gallery", href: "#gallery" },
                { label: "Pricing", href: "#pricing" },
                { label: "Offers", href: "#offers" },
                { label: "Contact", href: "#contact" },
              ].map((link) => (
                <li key={link.href}>
                  <a
                    href={link.href}
                    className="text-sm opacity-60 hover:opacity-100 transition-opacity duration-200"
                  >
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Services */}
          <div>
            <h4 className="font-heading font-bold text-sm mb-5 uppercase tracking-wider opacity-80">
              Services
            </h4>
            <ul className="space-y-3">
              {[
                "Classic Manicure",
                "Spa Pedicure",
                "Nail Art",
                "Gel Extensions",
                "Acrylic Sets",
                "Paraffin Treatment",
              ].map((s) => (
                <li key={s}>
                  <a
                    href="#services"
                    className="text-sm opacity-60 hover:opacity-100 transition-opacity duration-200"
                  >
                    {s}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h4 className="font-heading font-bold text-sm mb-5 uppercase tracking-wider opacity-80">
              Contact
            </h4>
            <ul className="space-y-4">
              <li className="flex items-start gap-3">
                <MapPin className="w-4 h-4 mt-0.5 shrink-0 opacity-60" />
                <span className="text-sm opacity-60">
                  Mobutu Road, Makindye
                  <br />
                  Kampala, Uganda
                </span>
              </li>
              <li className="flex items-start gap-3">
                <MessageCircle className="w-4 h-4 mt-0.5 shrink-0 opacity-60" />
                <a
                  href="https://wa.me/256755156536"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-sm opacity-60 hover:opacity-100 transition-opacity duration-200"
                >
                  +256 755 156 536
                </a>
              </li>
            </ul>
          </div>
        </div>

        {/* Divider */}
        <div
          className="h-px w-full mb-6"
          style={{ backgroundColor: "var(--muted-foreground)", opacity: 0.2 }}
        />

        {/* Bottom */}
        <div className="flex flex-col sm:flex-row items-center justify-between gap-4">
          <p className="text-xs opacity-40">
            © {new Date().getFullYear()} Da Nails Bar. All rights reserved.
          </p>
          <p className="text-xs opacity-40 flex items-center gap-1">
            Powered by{" "}
            <a
              href="https://haclab.net"
              target="_blank"
              rel="noopener noreferrer"
              className="hover:underline font-medium transition-opacity duration-200 hover:opacity-80"
            >
              Haclab Co Ltd
            </a>
          </p>
        </div>
      </div>
    </footer>
  );
}
