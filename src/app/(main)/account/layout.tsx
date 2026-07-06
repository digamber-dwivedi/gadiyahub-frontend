
import ClientWrapper from "@/screen/accounts/ClientWrapper";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Gadiyadekho Account",
  description: "Buy & Sell All Category of Vehicles",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return <ClientWrapper>{children}</ClientWrapper>;
}
