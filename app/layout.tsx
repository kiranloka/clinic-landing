import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "HealthCare - Trusted Medical Center",
  description:
    "Experience exceptional healthcare with our specialized doctors available 24/7. Book your appointment today.",
  openGraph: {
    title: "HealthCare Clinic - Premium Medical Services",
    description:
      "Experience exceptional healthcare with our specialized doctors available 24/7.",
    url: "https://healthcare-clinic.demo",
    siteName: "HealthCare Clinic",
    images: [
      {
        url: "/og.png",
        width: 1200,
        height: 630,
        alt: "HealthCare Clinic Preview",
      },
    ],
    locale: "en_US",
    type: "website",
  },
  icons: {
    icon: "/icon.png",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body
        className={`${geistSans.variable} ${geistMono.variable} antialiased`}
      >
        {children}
      </body>
    </html>
  );
}
