import type { Metadata } from "next";
import "../globals.css";
import PublicProviders from "../(main)/providers";
import AnalyticsWrapper from "@/components/AnalyticsWrapper";
export const metadata: Metadata = {
  title: "GadiyaHub",
  description: "Buy & Sell All Category of Vehicles",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <head>
        <noscript>
          <link
            rel="stylesheet"
            href="https://unpkg.com/swiper@9/swiper-bundle.min.css"
          />
        </noscript>
      </head>
      <body className="bg-base-100 text-base-content">
        {/* <AnalyticsWrapper /> */}
        <PublicProviders>{children}</PublicProviders>
      </body>
    </html>
  );
}
