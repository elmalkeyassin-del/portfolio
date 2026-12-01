import type { Metadata } from "next";
import { Geist, Geist_Mono, Space_Grotesk } from "next/font/google";
import "./globals.css";
import { Toaster } from "@/components/ui/toaster";
import { Toaster as SonnerToaster } from "@/components/ui/sonner";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

const spaceGrotesk = Space_Grotesk({
  variable: "--font-space-grotesk",
  subsets: ["latin"],
  weight: ["300", "400", "500", "600", "700"],
});

export const metadata: Metadata = {
  title: "Ahmed Elshawadfy | Machine Learning Student & AI Builder",
  description:
    "Portfolio of Ahmed Elshawadfy — third-year Computer Science student (Machine Learning track) at the Faculty of Computers and Information. Builder of AutoValue AI, robotics competitor and n8n automation enthusiast.",
  keywords: [
    "Ahmed Elshawadfy",
    "Machine Learning",
    "Computer Science",
    "AutoValue AI",
    "Car Price Prediction",
    "XGBoost",
    "Robotics",
    "n8n",
    "Egypt",
  ],
  authors: [{ name: "Ahmed Elshawadfy" }],
  icons: {
    icon: "/logo.svg",
  },
  openGraph: {
    title: "Ahmed Elshawadfy | Machine Learning Student & AI Builder",
    description:
      "Holographic portfolio of a third-year Computer Science student specialising in Machine Learning.",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "Ahmed Elshawadfy | Machine Learning Student",
    description: "Holographic portfolio of a Computer Science / ML student.",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body
        className={`${geistSans.variable} ${geistMono.variable} ${spaceGrotesk.variable} antialiased`}
      >
        {children}
        <Toaster />
        <SonnerToaster position="top-right" richColors closeButton />
      </body>
    </html>
  );
}
