// app/layout.tsx
import "./globals.css";
import { Metadata } from "next";
import { Inter } from "next/font/google";
import { GoogleAnalytics } from "@next/third-parties/google";
import { Toaster } from "react-hot-toast";
import { createStaticMetadata } from "@/lib/seo/staticSeo";
import { staticPagesSeo } from "@/lib/seo/staticPagesSeoData";
import dynamic from "next/dynamic";
import { Suspense } from "react";
import Preloading from "./preloading";
9
const BackToTop = dynamic(() => import("../components/comman/BackToTop"));
const inter = Inter({
  subsets: ["latin"],
  weight: ["100", "200", "300", "400", "500", "600", "700", "800", "900"],
  variable: "--font-inter",
  display: "swap",
});

export const metadata: Metadata = createStaticMetadata(staticPagesSeo.home);

export default function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  const GA_ID = process.env.GOOGLE_ANALYTICS_ID;
  return (
    <html lang="en" className={inter.className}>
      <head>
        <meta
          name="google-site-verification"
          content="z2VEHNOUPOogSnEW-sNurNEtfiXSRGc2YQ9Yi8cwCQA"
        />
        <link rel="canonical" href="https://gadiyahub.com/" />
      </head>
      <body className="text-base-content h-screen">
        {/* <Suspense fallback={<Preloading />}> */}
        <Toaster
          position="top-right"
          toastOptions={{
            duration: 3000,
            style: {
              fontSize: "15px",
              borderRadius: "8px",
            },
          }}
        />
        {children}
        <BackToTop />
        {/* </Suspense> */}
        {GA_ID && <GoogleAnalytics gaId={GA_ID} />}
      </body>
    </html>
  );
}
