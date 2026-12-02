import type { Metadata, Viewport } from "next";
import { Cormorant, PT_Sans, Noto_Sans_Ethiopic } from "next/font/google";
import "./globals.css";

const cormorant = Cormorant({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  style: ["normal", "italic"],
  variable: "--font-cormorant",
  display: "swap",
});

const ptSans = PT_Sans({
  subsets: ["latin"],
  weight: ["400", "700"],
  variable: "--font-pt-sans",
  display: "swap",
});

const notoEthiopic = Noto_Sans_Ethiopic({
  subsets: ["ethiopic"],
  weight: ["400", "600"],
  variable: "--font-noto-ethiopic",
  display: "swap",
});

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  viewportFit: "cover",
  themeColor: "#090909",
};

export const metadata: Metadata = {
  title: "Mahlet & Dawit — Wedding Invitation",
  description:
    "Cinematic bilingual luxury wedding invitation for Mahlet & Dawit in Addis Ababa, Ethiopia.",
  openGraph: {
    title: "Mahlet & Dawit — Wedding Invitation",
    description:
      "Cinematic bilingual luxury wedding invitation for Mahlet & Dawit in Addis Ababa, Ethiopia.",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "Mahlet & Dawit — Wedding Invitation",
    description:
      "Cinematic bilingual luxury wedding invitation for Mahlet & Dawit in Addis Ababa, Ethiopia.",
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html
      lang="en"
      className={`scroll-smooth ${cormorant.variable} ${ptSans.variable} ${notoEthiopic.variable}`}
    >
      <body
        suppressHydrationWarning
        className="bg-surface text-on-surface font-body antialiased selection:bg-primary selection:text-on-primary"
      >
        {children}
      </body>
    </html>
  );
}
