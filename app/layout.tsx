import { Suspense } from "react";
import type { Metadata } from "next";
import { Newsreader, Plus_Jakarta_Sans, PT_Serif } from "next/font/google";
import { DEFAULT_LANGUAGE, SITE_METADATA } from "@/constant";
import { AppChrome } from "@/components/layout/app-chrome";
import { IntroGuard } from "@/components/layout/intro-guard";
import { TransitionProvider } from "@/providers/transition-provider";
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

const newsreader = Newsreader({
  variable: "--font-newsreader",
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
      lang={DEFAULT_LANGUAGE}
      className={`${plusJakartaSans.variable} ${ptSerif.variable} ${newsreader.variable} h-full antialiased`}
    >
      <body className="min-h-full flex flex-col font-primary">
        <Suspense fallback={null}>
          <TransitionProvider>
            <IntroGuard />
            <AppChrome />
            <div data-page-wrapper className="flex min-h-full flex-1 flex-col">
              {children}
            </div>
          </TransitionProvider>
        </Suspense>
      </body>
    </html>
  );
}
