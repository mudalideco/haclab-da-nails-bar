import type { Metadata } from "next";
import { Playfair_Display, DM_Sans } from "next/font/google";
import Script from "next/script";
import "./globals.css";
import { SmoothScrollProvider } from "@/components/primitives/SmoothScrollProvider";
import { CursorFollower } from "@/components/primitives/CursorFollower";
import { GrainOverlay } from "@/components/primitives/GrainOverlay";

const playfairDisplay = Playfair_Display({
  variable: "--font-heading",
  subsets: ["latin"],
  display: "swap",
});

const dmSans = DM_Sans({
  variable: "--font-body",
  subsets: ["latin"],
  display: "swap",
});

export const metadata: Metadata = {
  title: "Da Nails Bar | Premium Nail Salon in Makindye, Kampala",
  description:
    "Kampala's premier nail salon on Mobutu Road, Makindye. Expert manicure, pedicure & nail art. Open daily 9am-9pm.",
  keywords: [
    "nail salon Kampala",
    "Makindye nail bar",
    "manicure Kampala",
    "pedicure Kampala",
    "nail art Uganda",
    "Da Nails Bar",
    "beauty salon Makindye",
  ],
  openGraph: {
    title: "Da Nails Bar | Premium Nail Care in Kampala",
    description:
      "Expert manicure, pedicure, and nail art on Mobutu Road, Makindye. Open daily 9am–9pm.",
    type: "website",
    locale: "en_UG",
    siteName: "Da Nails Bar",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${playfairDisplay.variable} ${dmSans.variable} h-full antialiased`}
    >
      <head>
        <Script
          id="analytics"
          src="https://www.googletagmanager.com/gtag/js?id=G-S5DH1VCH6L"
          strategy="afterInteractive"
        />
        <Script id="gtag" strategy="afterInteractive">
          {`window.dataLayer = window.dataLayer || []; function gtag(){dataLayer.push(arguments);} gtag('js', new Date()); gtag('config', 'G-S5DH1VCH6L');`}
        </Script>
      </head>
      <body className="min-h-full flex flex-col font-body">
        <SmoothScrollProvider>
          <CursorFollower />
          <GrainOverlay opacity={0.025} />
          {children}
        </SmoothScrollProvider>
      </body>
    </html>
  );
}
