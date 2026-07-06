"use client";
import React, { useEffect, useState } from "react";
const LOCAL_KEY = "ga_consent_v1";

export default function CookieConsent() {
  const [visible, setVisible] = useState(false);
  const [accepted, setAccepted] = useState<boolean | null>(null);

  useEffect(() => {
    try {
      const stored = localStorage.getItem(LOCAL_KEY);
      console.log("[CookieConsent] stored:", stored);
      if (stored === null) {
        setVisible(true);
        setAccepted(null);
      } else {
        setAccepted(stored === "accepted");
        setVisible(false);
      }
    } catch (e) {
      setVisible(true);
      setAccepted(null);
    }

    // Dev helpers: reopen popup & clear stored consent
    // Only attach on client and remove on unmount
    (window as any).showGaConsent = () => setVisible(true);
    (window as any).clearGaConsent = () => {
      try {
        localStorage.removeItem(LOCAL_KEY);
        setAccepted(null);
        setVisible(true);
        console.log("[CookieConsent] cleared stored consent");
      } catch (err) {
        console.warn("[CookieConsent] clearGaConsent failed", err);
      }
    };

    return () => {
      try {
        delete (window as any).showGaConsent;
        delete (window as any).clearGaConsent;
      } catch {
        (window as any).showGaConsent = undefined;
        (window as any).clearGaConsent = undefined;
      }
    };
  }, []);

  const accept = () => {
    console.log("[CookieConsent] accept clicked");
    try {
      localStorage.setItem(LOCAL_KEY, "accepted");
    } catch (e) {
      console.warn("[CookieConsent] localStorage set failed", e);
    }
    setAccepted(true);
    setVisible(false);
    window.dispatchEvent(
      new CustomEvent("ga:consent", { detail: { consent: true } })
    );
  };

  const reject = () => {
    try {
      localStorage.setItem(LOCAL_KEY, "rejected");
    } catch (e) {
      console.warn("[CookieConsent] localStorage set failed", e);
    }
    setAccepted(false);
    setVisible(false);
    window.dispatchEvent(
      new CustomEvent("ga:consent", { detail: { consent: false } })
    );
  };

  const openManage = () => setVisible(true);

  return (
    <>
      {visible && (
        <div
          role="dialog"
          aria-label="Analytics consent"
          style={{
            position: "fixed",
            right: 20,
            bottom: 20,
            maxWidth: 420,
            padding: 16,
            borderRadius: 12,
            boxShadow: "0 6px 18px rgba(0,0,0,0.12)",
            background: "linear-gradient(135deg,#ffeb3b,#ff7043)",
            zIndex: 9999,
            color: "#111",
            fontFamily: "Inter, system-ui, sans-serif",
          }}
        >
          <div style={{ fontWeight: 800, marginBottom: 6 }}>
            We use cookies — quick heads up
          </div>
          <div style={{ fontSize: 13, marginBottom: 12 }}>
            We use analytics cookies to improve the site. Accept to help us make
            the app faster and smarter. Reject to keep it minimal.
          </div>
          <div style={{ display: "flex", gap: 8, justifyContent: "flex-end" }}>
            <button
              onClick={reject}
              style={{
                padding: "8px 12px",
                borderRadius: 8,
                background: "transparent",
                border: "1px solid rgba(0,0,0,0.12)",
                cursor: "pointer",
              }}
            >
              Reject
            </button>
            <button
              onClick={accept}
              style={{
                padding: "8px 12px",
                borderRadius: 8,
                background: "#0b6efd",
                color: "white",
                border: "none",
                cursor: "pointer",
              }}
            >
              Accept & improve
            </button>
          </div>
        </div>
      )}

      {/* Manage button visible if user already chose */}
      {!visible && accepted !== null && (
        <button
          onClick={openManage}
          title="Manage cookies"
          style={{
            position: "fixed",
            left: 20,
            bottom: 20,
            padding: "8px 10px",
            borderRadius: 8,
            background: "#fff",
            border: "1px solid rgba(0,0,0,0.08)",
            boxShadow: "0 4px 12px rgba(0,0,0,0.08)",
            zIndex: 9998,
            cursor: "pointer",
          }}
        >
          Manage cookies
        </button>
      )}
    </>
  );
}
