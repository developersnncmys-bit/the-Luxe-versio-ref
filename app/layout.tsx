import type { Metadata } from "next";
import { Inter, Inter_Tight, Noto_Serif_Display, Pinyon_Script } from "next/font/google";
import { SmoothScroll } from "@/components/site/smooth-scroll";
import { SiteChrome } from "@/components/site/site-chrome";
import { ScrollTopOnRoute } from "@/components/site/scroll-top-on-route";
import { Preloader } from "@/components/ui/preloader";
import { StoreProvider } from "@/components/store/store-provider";
import { StoreMount } from "@/components/store/store-mount";
import "./globals.css";

const display = Inter_Tight({
  subsets: ["latin"],
  weight: ["500", "600", "700", "800"],
  variable: "--font-display",
  display: "swap"
});

const sans = Inter({
  subsets: ["latin"],
  weight: ["300", "400", "500"],
  variable: "--font-sans",
  display: "swap"
});

const serifDisplay = Noto_Serif_Display({
  subsets: ["latin"],
  weight: ["300", "400", "500", "600", "700"],
  style: ["normal", "italic"],
  variable: "--font-serif-display",
  display: "swap"
});

// Cursive script face used for the signature-reveal on /the-signature.
// Only loaded weight — the glyph set is tiny, so the extra font budget
// is negligible.
const script = Pinyon_Script({
  subsets: ["latin"],
  weight: ["400"],
  variable: "--font-script",
  display: "swap"
});

export const metadata: Metadata = {
  title: "THE LUXE VERSION — SHOWPIECES & MIRRORS, REDEFINED.",
  description:
    "A house of decorative showpieces and mirrors — pieces conceived as compositions.",
  metadataBase: new URL("https://theluxeversion.example"),
  icons: {
    icon: "/fav-icon.png",
    shortcut: "/fav-icon.png",
    apple: "/fav-icon.png"
  },
  openGraph: {
    title: "THE LUXE VERSION",
    description: "Showpieces & mirrors, redefined.",
    type: "website"
  }
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className={`${display.variable} ${sans.variable} ${serifDisplay.variable} ${script.variable}`}>
      <body className="font-sans bg-ink text-chalk antialiased">
        <Preloader />
        <StoreProvider>
          <SmoothScroll>
            <ScrollTopOnRoute />
            <SiteChrome>{children}</SiteChrome>
          </SmoothScroll>
          <StoreMount />
        </StoreProvider>
      </body>
    </html>
  );
}
