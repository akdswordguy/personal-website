import type { Metadata } from "next";
import "./globals.css";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import { siteConfig } from "@/data/siteConfig";

export const metadata: Metadata = {
  title: {
    default: "D. Aditya Kiran — Systems, Backend & Full-Stack Engineer",
    template: "%s | Aditya Kiran",
  },
  description:
    "Personal digital studio and engineering portfolio of D. Aditya Kiran. Building robust backend systems, cybersecurity tools, full-stack products, and KIRA brand experiments.",
  keywords: [
    "Aditya Kiran",
    "Computer Science Engineer",
    "Backend Systems",
    "Full-Stack Developer",
    "ICPC Proctoring",
    "KIRA Store",
    "Amrita Vishwa Vidyapeetham",
    "Cybersecurity Testing",
    "Python",
    "Next.js",
    "Django",
    "GraphQL",
  ],
  authors: [{ name: "D. Aditya Kiran", url: siteConfig.github }],
  openGraph: {
    title: "D. Aditya Kiran — Systems & Software Portfolio",
    description:
      "Backend systems, full-stack architectures, cybersecurity tools, and KIRA product studio.",
    url: siteConfig.url,
    siteName: "Aditya Kiran Studio",
    locale: "en_US",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "D. Aditya Kiran — Systems & Software Portfolio",
    description: "Backend systems, full-stack architectures, and KIRA product studio.",
  },
  robots: {
    index: true,
    follow: true,
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" className="dark">
      <body className="min-h-screen bg-[#090A0B] text-[#F3F2ED] antialiased selection:bg-[#C7FF5E] selection:text-[#090A0B]">
        <div className="flex flex-col min-h-screen">
          <Navbar />
          <main className="flex-1">{children}</main>
          <Footer />
        </div>
      </body>
    </html>
  );
}
