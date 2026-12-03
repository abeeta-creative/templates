import type { Metadata, Viewport } from "next";
import "@fontsource/cormorant-garamond/400.css";
import "@fontsource/cormorant-garamond/400-italic.css";
import "@fontsource/cormorant-garamond/500.css";
import "@fontsource/cormorant-garamond/600.css";
import "@fontsource/plus-jakarta-sans/300.css";
import "@fontsource/plus-jakarta-sans/400.css";
import "@fontsource/plus-jakarta-sans/500.css";
import "@fontsource/plus-jakarta-sans/600.css";
import "@fontsource/noto-serif-ethiopic/400.css";
import "@fontsource/noto-serif-ethiopic/500.css";
import "./globals.css";
import { WEDDING_DATA } from "@/data/wedding";

export const metadata: Metadata = {
  title: `${WEDDING_DATA.couple.groomFirst} & ${WEDDING_DATA.couple.brideFirst} — Ethiopian Gojjo Wedding Invitation`,
  description: `Join ${WEDDING_DATA.couple.groom} and ${WEDDING_DATA.couple.bride} on ${WEDDING_DATA.date.displayDate} at ${WEDDING_DATA.venue.name} in ${WEDDING_DATA.venue.city}.`,
};

export const viewport: Viewport = {
  themeColor: "#15110d",
  width: "device-width",
  initialScale: 1,
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body className="min-h-screen bg-[#f6f0e6] text-[#231c15] selection:bg-[#b68e56]/30 selection:text-[#231c15]">
        {children}
      </body>
    </html>
  );
}
