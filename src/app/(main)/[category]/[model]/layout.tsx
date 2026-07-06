"use client";

import HeaderTabs from "@/screen/vehicle_details/components/HeaderTabs";

export default function Layout({ children }: { children: React.ReactNode }) {
  return (
    <div>
      <HeaderTabs />
      <div>{children}</div>
    </div>
  );
}
