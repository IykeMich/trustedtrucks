import { ImageResponse } from "next/og";

export const alt = "TrustedTrucks: Freight moves the world. Trust moves freight forward.";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export default function OgImage() {
  return new ImageResponse(
    (
      <div style={{ width: "100%", height: "100%", display: "flex", flexDirection: "column", justifyContent: "space-between", padding: 72, background: "#110e18", color: "#f4f2ed" }}>
        <div style={{ display: "flex", alignItems: "center", gap: 18, fontSize: 30, letterSpacing: 6 }}>
          <svg width="44" height="44" viewBox="0 0 32 32">
            <path d="M4.75 2H27.25a2.75 2.75 0 0 1 0 5.5h-6.6a1.9 1.9 0 0 0-1.9 1.9v11.15a2.75 2.75 0 0 1-5.5 0V9.4a1.9 1.9 0 0 0-1.9-1.9h-6.6a2.75 2.75 0 0 1 0-5.5Z" fill="#f4f2ed" />
            <circle cx="16" cy="27.3" r="3.25" fill="#ffad00" />
          </svg>
          TRUSTEDTRUCKS
        </div>
        <div style={{ display: "flex", flexDirection: "column", fontSize: 76, fontWeight: 600, lineHeight: 1.02, letterSpacing: -3 }}>
          <span>Freight moves the world.</span>
          <span style={{ color: "#cdb7f5" }}>Trust moves freight forward.</span>
        </div>
        <div style={{ display: "flex", justifyContent: "space-between", fontSize: 24, color: "#aaa3b8" }}>
          <span>The digital infrastructure for European freight</span>
          <span style={{ display: "flex", alignItems: "center", gap: 12 }}>
            <span style={{ width: 14, height: 14, borderRadius: 7, background: "#ffad00" }} />
            Quotation to payment
          </span>
        </div>
      </div>
    ),
    size,
  );
}
