import type { Metadata, Viewport } from "next";
import { Stick_No_Bills, Yaldevi } from "next/font/google";
import { Petals } from "@/components/Petals";
import { SiteFooter } from "@/components/SiteFooter";
import { SiteHeader } from "@/components/SiteHeader";
import { event, siteUrl } from "@/lib/content";
import "./globals.css";

// Both typefaces come from Sri Lanka's Mooniak and cover Sinhala as well as Latin.
// `subsets` only picks what is preloaded: the Sinhala files still load on pages that use them.
// Headings: modelled on the island's hand-stencilled "Stick No Bills" wall notices.
const display = Stick_No_Bills({
  variable: "--font-stick",
  subsets: ["latin"],
});

// Running text.
const text = Yaldevi({
  variable: "--font-yaldevi",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: {
    default: `${event.name} Sri Lanka`,
    template: `%s | ${event.name}`,
  },
  description: `${event.fullName}. The international AIESEC conference in Sri Lanka, organised by ${event.host}.`,
};

export const viewport: Viewport = {
  themeColor: "#fbf6ec",
  // Fills the screen around a notch; --edge in globals.css keeps the content clear of it.
  viewportFit: "cover",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="en"
      data-scroll-behavior="smooth"
      className={`${display.variable} ${text.variable} antialiased`}
    >
      <body className="flex min-h-dvh flex-col">
        <a
          href="#main"
          className="btn btn-primary sr-only focus:not-sr-only focus:fixed focus:top-3 focus:left-3 focus:z-[60]"
        >
          Skip to content
        </a>
        <SiteHeader />
        <main id="main" className="flex-1">
          {children}
        </main>
        <SiteFooter />
        <Petals />
      </body>
    </html>
  );
}
