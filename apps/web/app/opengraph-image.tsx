import { ImageResponse } from "next/og";

export const alt = "SmallDevTool - Free online PDF, image, AI and developer tools";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export default function OpengraphImage() {
  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          justifyContent: "center",
          padding: "80px",
          background: "linear-gradient(120deg, #0F766E 0%, #1D4ED8 60%, #0F172A 100%)",
          color: "#ffffff",
          fontFamily: "sans-serif"
        }}
      >
        <div style={{ fontSize: 30, letterSpacing: 6, textTransform: "uppercase", opacity: 0.85 }}>Free online tools</div>
        <div style={{ fontSize: 96, fontWeight: 700, marginTop: 24, lineHeight: 1.05 }}>SmallDevTool</div>
        <div style={{ fontSize: 40, marginTop: 28, opacity: 0.95 }}>PDF, image, AI, text and developer tools</div>
        <div style={{ fontSize: 30, marginTop: 48, opacity: 0.8 }}>No sign-up · Fast · Secure</div>
      </div>
    ),
    { ...size }
  );
}
