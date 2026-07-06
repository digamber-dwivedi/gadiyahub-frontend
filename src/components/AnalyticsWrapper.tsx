"use client";
import dynamic from "next/dynamic";
import React from "react";

const GaClientTracker = dynamic(() => import("@/app/ga-client-tracker"), {
  ssr: false,
});
const CookieConsent = dynamic(() => import("@/components/CookieConsent"), {
  ssr: false,
});

export default function AnalyticsWrapper() {
  return (
    <>
      <GaClientTracker />
      <CookieConsent />
    </>
  );
}
