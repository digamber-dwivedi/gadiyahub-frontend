import { Navbar, Footer } from "@/components/layout";
import NextTopLoader from "nextjs-toploader";
import { Suspense } from "react";

async function getFooterData() {
  const res = await fetch(
    "https://api.gadiyadekhe.com/api/wdc/static-page-placement/pagekey?pagekey=Footer",
    {
      next: { revalidate: 604800 },
    },
  );

  if (!res.ok) return null;

  return res.json();
}

async function FooterSection() {
  const footerData = await getFooterData();

  return <Footer data={footerData} />;
}

export default function ClientLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <div className="w-full">
      <NextTopLoader color="#20569c" height={3} showSpinner={false} />

      <Navbar />

      <div className="container max-xl:max-w-[1280px] mx-auto min-h-[500px]">
        {children}
      </div>

      {/* Footer streaming */}

      <Suspense fallback={<div className="h-[300px]" />}>
        <FooterSection />
      </Suspense>
    </div>
  );
}
