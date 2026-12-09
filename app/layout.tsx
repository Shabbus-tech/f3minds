import type { Metadata, Viewport } from "next";
import { Manrope, Space_Grotesk } from "next/font/google";
import "./globals.css";
import Nav from "@/components/Nav";
import Footer from "@/components/Footer";
import RevealObserver from "@/components/RevealObserver";

const display = Space_Grotesk({ subsets: ["latin"], weight: ["500", "700"], variable: "--font-display" });
const body = Manrope({ subsets: ["latin"], weight: ["400", "500", "600", "700"], variable: "--font-body" });

export const metadata: Metadata = {
  metadataBase: new URL("https://f3minds.com"),
  title: { default: "F3 Minds | Digital Marketing, Branding & Technology Agency", template: "%s | F3 Minds" },
  description:
    "F3 Minds is a growth and technology partner: digital marketing, branding, website and app development, AI solutions and AI creative production for ambitious brands in India and worldwide.",
  openGraph: { title: "F3 Minds | We turn big ideas into bigger businesses", description: "Digital marketing, branding, creative design and technology to help businesses attract customers and grow.", type: "website", siteName: "F3 Minds" },
  twitter: { card: "summary_large_image" },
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
        <Nav />
        <main id="main">{children}</main>
        <Footer />
        <RevealObserver />
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(orgLd) }} />
      </body>
    </html>
  );
}
