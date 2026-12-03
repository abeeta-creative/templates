import type { Metadata } from "next";
import {
  Cormorant_Garamond,
  Noto_Serif_Ethiopic,
  Plus_Jakarta_Sans,
} from "next/font/google";
import "./globals.css";
import { WEDDING_DATA } from "@/data/wedding";

const cormorant = Cormorant_Garamond({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  style: ["normal", "italic"],
  variable: "--font-cormorant",
  display: "swap",
});

const jakarta = Plus_Jakarta_Sans({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  variable: "--font-jakarta",
  display: "swap",
});

const ethiopic = Noto_Serif_Ethiopic({
  subsets: ["ethiopic"],
  weight: ["400", "500", "600"],
  variable: "--font-ethiopic",
  display: "swap",
});

export const metadata: Metadata = {
  title: `${WEDDING_DATA.couple.groomFirst.en} & ${WEDDING_DATA.couple.brideFirst.en} — Ethiopian Wedding Invitation`,
  description: `Celebrate the wedding of ${WEDDING_DATA.couple.groomFull.en} and ${WEDDING_DATA.couple.brideFull.en} on ${WEDDING_DATA.event.displayDate.en} in ${WEDDING_DATA.event.city.en}.`,
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="en"
      className={`${cormorant.variable} ${jakarta.variable} ${ethiopic.variable} h-full`}
    >
      <body className="min-h-full flex flex-col bg-[#F8F3E9] text-[#211B1B] antialiased">
        {children}
      </body>
    </html>
  );
}
