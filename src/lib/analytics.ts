// Conversion events (PRD §11). Pushed to window.dataLayer; GTM/GA4 pick them up when configured.
export type TrackEvent =
  | "join_network_click"
  | "audience_cta_click"
  | "audience_select"
  | "contact_click"
  | "app_download_click"
  | "workflow_stage_select"
  | "corridor_select"
  | "simulator_click"
  | (string & {});

declare global {
  interface Window {
    dataLayer?: Record<string, unknown>[];
  }
}

export function track(event: TrackEvent, params: Record<string, string | undefined> = {}) {
  if (typeof window === "undefined") return;
  window.dataLayer = window.dataLayer ?? [];
  window.dataLayer.push({ event, ...params });
}
