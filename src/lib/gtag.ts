export const GA_MEASUREMENT_ID = process.env.NEXT_PUBLIC_GA_ID || "";

declare global {
  interface Window {
    dataLayer?: any[];
    gtag?: (...args: any[]) => void;
  }
}

/**
 * Initialize gtag in the browser (creates the standard shim and calls config).
 * Call after the gtag script is loaded.
 */
export const initGtag = (id: string) => {
  if (typeof window === "undefined") return;

  // standard gtag shim: push `arguments` so GA expects the same shape
  window.dataLayer = window.dataLayer || [];
  function gtagShim() {
    // note: `arguments` is the Arguments object (expected by GA)
    // eslint-disable-next-line prefer-rest-params
    (window.dataLayer as any).push(arguments);
  }

  // attach to window
  window.gtag = gtagShim as any;

  const g = window.gtag;
  if (!g) return;
  // initialize
  g("js", new Date());
  // set config; debug_mode true helps DebugView during dev
  g("config", id, { page_path: window.location.pathname, debug_mode: true });
};

export const pageview = (url: string) => {
  if (typeof window === "undefined") return;
  const g = window.gtag;
  if (!g) {
    return;
  }
  g("event", "page_view", { page_path: url });
};

export const event = ({
  action,
  category,
  label,
  value,
}: {
  action: string;
  category?: string;
  label?: string;
  value?: number;
}) => {
  if (typeof window === "undefined") return;
  const g = window.gtag;
  if (!g) return;
  g("event", action, {
    event_category: category,
    event_label: label,
    value,
  });
};
