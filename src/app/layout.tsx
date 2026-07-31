import type { Metadata } from "next";
import { Geist, Geist_Mono, Manrope } from "next/font/google";
import { ThemeProvider } from "../providers/ThemeProvider";
import { CursorProvider } from "../providers/CursorProvider";
import { SoundProvider } from "../providers/SoundProvider";
import { SmoothScrollProvider } from "../providers/SmoothScrollProvider";
import { SkipLink } from "../components/shared/SkipLink";
import "./globals.css";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

const manrope = Manrope({
  variable: "--font-manrope",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "EquiX | Interactive Tactile Learning Platform",
  description: "EquiX transforms abstract mathematical equations and scientific concepts into interactive, tactile simulations. Drag nodes, adjust waves, and build visual intuition.",
  keywords: ["interactive math", "active learning", "tactile EdTech", "visual trigonometry", "Fourier synthesis", "Galton Board simulation"],
  authors: [{ name: "EquiX EdTech Team" }],
  openGraph: {
    title: "EquiX | Interactive Tactile Learning Platform",
    description: "Understand STEM actively. Drag components, tweak sine wave harmonics, and test logic gates live in your browser.",
    type: "website",
    locale: "en_US",
    url: "https://equix-learning.com",
    siteName: "EquiX",
  },
  twitter: {
    card: "summary_large_image",
    title: "EquiX | Interactive Tactile Learning Platform",
    description: "Tactile mathematics and physics simulation sandbox. Learn actively, not passively.",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${geistSans.variable} ${geistMono.variable} ${manrope.variable} h-full antialiased`}
      suppressHydrationWarning
    >
      <body className="min-h-full flex flex-col bg-white text-slate-900">
        <SoundProvider>
          <ThemeProvider>
            <SmoothScrollProvider>
              <CursorProvider>
                <SkipLink />
                {children}
              </CursorProvider>
            </SmoothScrollProvider>
          </ThemeProvider>
        </SoundProvider>
      </body>
    </html>
  );
}
