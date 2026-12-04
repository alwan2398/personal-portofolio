import { Suspense } from "react";
import type { Metadata } from "next";
import { Plus_Jakarta_Sans, PT_Serif } from "next/font/google";
import { SITE_METADATA } from "@/constant";
import { IntroGuard } from "@/components/layout/intro-guard";
import { Navbar } from "@/components/layout/navbar";
import "./globals.css";

const plusJakartaSans = Plus_Jakarta_Sans({
  variable: "--font-plus-jakarta",
  subsets: ["latin"],
  display: "swap",
});

const ptSerif = PT_Serif({
  weight: ["400", "700"],
  style: ["normal", "italic"],
  variable: "--font-pt-serif",
  subsets: ["latin"],
  display: "swap",
});

export const metadata: Metadata = {
  title: SITE_METADATA.title,
  description: SITE_METADATA.description,
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="en"
      className={`${plusJakartaSans.variable} ${ptSerif.variable} h-full antialiased`}
    >
      <body className="min-h-full flex flex-col font-primary">
        <Suspense fallback={null}>
          <IntroGuard />
          <Navbar />
        </Suspense>
        {children}
      </body>
    </html>
  );
}
