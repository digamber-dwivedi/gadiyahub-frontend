"use client";
import { useEffect } from "react";
import { usePathname, useSearchParams } from "next/navigation";
import { GA_MEASUREMENT_ID, initGtag, pageview } from "@/lib/gtag";

function removeGtagScript(id: string) {
  try {
    const scripts = Array.from(
      document.querySelectorAll(`script[src*="gtag/js?id=${id}"]`)
    );
    scripts.forEach((s) => s.remove());

    // remove inline config scripts containing the id (best-effort)
    const inline = Array.from(document.querySelectorAll("script")).find(
      (s) =>
        s.textContent?.includes(`gtag('config', '${id}`) ||
        s.textContent?.includes(`gtag('config', "${id}`)
    );
    if (inline) inline.remove();

    // cleanup globals
    try {
      // @ts-ignore
      delete (window as any).gtag;
      // @ts-ignore
      delete (window as any).dataLayer;
    } catch (e) {
      (window as any).gtag = undefined;
      (window as any).dataLayer = undefined;
    }
  } catch (err) {
    console.warn("[GaClientTracker] removeGtagScript error", err);
  }
}

export default function GaClientTracker() {
  const pathname = usePathname();
  const search = useSearchParams();
  const fullPath = pathname + (search ? `?${search.toString()}` : "");

  useEffect(() => {
    const handler = (e: any) => {
      const consent = e?.detail?.consent;

      if (consent === true) {
        if (!GA_MEASUREMENT_ID) {
          return;
        }
        // load script if not present
        if (
          !document.querySelector(
            `script[src*="gtag/js?id=${GA_MEASUREMENT_ID}"]`
          )
        ) {
          const script = document.createElement("script");
          script.src = `https://www.googletagmanager.com/gtag/js?id=${GA_MEASUREMENT_ID}`;
          script.async = true;
          document.head.appendChild(script);
          script.onload = () => {
            console.log(
              "[GaClientTracker] gtag script loaded, calling initGtag"
            );
            initGtag(GA_MEASUREMENT_ID);
            // first pageview
            pageview(window.location.pathname + window.location.search);
          };
        } else {
          initGtag(GA_MEASUREMENT_ID);
          pageview(window.location.pathname + window.location.search);
        }
      } else if (consent === false) {
        // remove script and cleanup
        if (GA_MEASUREMENT_ID) removeGtagScript(GA_MEASUREMENT_ID);
      }
    };

    window.addEventListener("ga:consent", handler);

    // if user already accepted previously, load immediately
    try {
      const stored = localStorage.getItem("ga_consent_v1");
      if (stored === "accepted" && GA_MEASUREMENT_ID) {
        if (
          !document.querySelector(
            `script[src*="gtag/js?id=${GA_MEASUREMENT_ID}"]`
          )
        ) {
          const script = document.createElement("script");
          script.src = `https://www.googletagmanager.com/gtag/js?id=${GA_MEASUREMENT_ID}`;
          script.async = true;
          document.head.appendChild(script);
          script.onload = () => {
            console.log("[GaClientTracker] initial load script on page load");
            initGtag(GA_MEASUREMENT_ID);
          };
        } else {
          initGtag(GA_MEASUREMENT_ID);
        }
      }
    } catch (e) {
      console.log("[GaClientTracker] localStorage read error", e);
    }

    return () => window.removeEventListener("ga:consent", handler);
  }, []);

  // send pageview on pathname change (client nav)
  useEffect(() => {
    if (typeof window === "undefined") return;
    if ((window as any).gtag) {
      pageview(fullPath);
    }
  }, [fullPath]);

  return null;
}
