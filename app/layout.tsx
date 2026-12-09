import type { Metadata, Viewport } from "next";
import { Manrope, Space_Grotesk } from "next/font/google";
import "./globals.css";
import SmoothScroll from "@/components/SmoothScroll";
import Cursor from "@/components/Cursor";
import Nav from "@/components/Nav";
import Footer from "@/components/Footer";
import ScrollProgress from "@/components/ScrollProgress";
import VersionSwitch from "@/components/VersionSwitch";

const display = Space_Grotesk({ subsets: ["latin"], weight: ["500", "700"], variable: "--font-display" });
const body = Manrope({ subsets: ["latin"], weight: ["400", "500", "600", "700"], variable: "--font-body" });

export const metadata: Metadata = {
  metadataBase: new URL("https://f3minds.com"),
  title: { default: "F3 Minds | Minds That Move Brands", template: "%s | F3 Minds" },
  description:
    "F3 Minds is a growth and technology partner: digital marketing, branding, website and app development, AI solutions and AI creative production for ambitious brands in India and worldwide.",
  openGraph: { title: "F3 Minds | Minds That Move Brands", description: "We turn big ideas into bigger businesses.", type: "website" },
};

export const viewport: Viewport = { themeColor: "#090909" };

const orgLd = {
  "@context": "https://schema.org",
  "@type": "Organization",
  name: "F3 Minds",
  slogan: "Minds That Move Brands.",
  email: "contact@f3minds.com",
  url: "https://f3minds.com",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className={`${display.variable} ${body.variable}`}>
      <body>
        <a href="#main" className="skip">Skip to content</a>
        <ScrollProgress />
        <SmoothScroll />
        <Cursor />
        <Nav />
        <main id="main">{children}</main>
        <Footer />
        <VersionSwitch />
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(orgLd) }} />
      </body>
    </html>
  );
}
