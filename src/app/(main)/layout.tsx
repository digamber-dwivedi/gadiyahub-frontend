import { Providers } from "../providers";
import ClientLayout from "./client-layout";


export default function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <div className="text-base-content">
      <Providers>
        <ClientLayout>{children}</ClientLayout>
      </Providers>
    </div>
  );
}
