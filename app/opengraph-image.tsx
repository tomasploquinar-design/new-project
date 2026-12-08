import { ImageResponse } from "next/og";

export const alt = "Retailer.com — The AI Platform for Independent Grocers";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export default function OgImage() {
  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          justifyContent: "space-between",
          padding: 80,
          background: "#FBF7EE",
          color: "#0F1A14",
        }}
      >
        <div style={{ display: "flex", alignItems: "baseline", fontSize: 44, fontWeight: 700 }}>
          Retailer<span style={{ color: "#FF6B2C", fontSize: 30 }}>.com</span>
        </div>
        <div style={{ fontSize: 68, fontWeight: 700, lineHeight: 1.05, letterSpacing: -2, maxWidth: 980 }}>
          The AI platform independent grocers use to grow sales and protect margins.
        </div>
        <div style={{ display: "flex", gap: 16 }}>
          <div style={{ background: "#2F7D4F", color: "white", padding: "12px 24px", borderRadius: 999, fontSize: 28 }}>Grow</div>
          <div style={{ background: "#2B4C7E", color: "white", padding: "12px 24px", borderRadius: 999, fontSize: 28 }}>Operate</div>
        </div>
      </div>
    ),
    size,
  );
}
