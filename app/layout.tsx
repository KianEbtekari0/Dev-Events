import type { Metadata } from "next";
import "./globals.css";
import { Schibsted_Grotesk, Martian_Mono } from 'next/font/google';
import LightRays from "@/components/LightRays";
import Navbar from '@/components/Navbar'

const schibstedGrotesk = Schibsted_Grotesk({
  subsets: ['latin'],
  variable: "--font-schibsted-grotesk"
})

const martianMono = Martian_Mono({
  subsets: ['latin'],
  variable: "--font-martian-mono"
})

export const metadata: Metadata = {
  title: "DevEvent",
  description: "The Hub For Every Dev Event ZYou Mustn't Miss",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body
        className={`${martianMono.variable} ${schibstedGrotesk.variable} min-h-screen antialiased`}
      >
        <Navbar />
        
        {/* <div className="absolute inset-0 top-0 z-[-1] min-h-screen">
          <LightRays
            raysOrigin="top-center-offset"
            raysColor="#5dfeca"
            raysSpeed={0.5}
            lightSpread={0.9}
            rayLength={1.4}
            followMouse={true}
            mouseInfluence={0.02}
            noiseAmount={0}
            distortion={0.01}
          />
        </div> */}
        <main>
          {children}
        </main>
      </body>
    </html>
  );
}
