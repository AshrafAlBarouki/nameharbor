export type TrackingEventName =
  | "generate"
  | "regenerate"
  | "clear"
  | "copy_name"
  | "copy_domain"
  | "save"
  | "check_com"
  | "check_ae"
  | "get_hosting"
  | "get_business_email";

export type TrackingPayload = Record<string, string | number | boolean | null | undefined>;

type TrackingEvent = {
  name: TrackingEventName;
  payload?: TrackingPayload;
  timestamp: string;
};

declare global {
  interface Window {
    dataLayer?: Array<Record<string, unknown>>;
  }
}

export function trackEvent(name: TrackingEventName, payload?: TrackingPayload) {
  if (typeof window === "undefined") {
    return;
  }

  const event: TrackingEvent = {
    name,
    payload,
    timestamp: new Date().toISOString(),
  };

  if (Array.isArray(window.dataLayer)) {
    window.dataLayer.push({
      event: "nameharbor_interaction",
      name,
      payload,
      timestamp: event.timestamp,
    });
  }

  if (process.env.NODE_ENV !== "production") {
    console.info("[NameHarbor tracking]", event);
  }
}
