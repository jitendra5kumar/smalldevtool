import { ImageResponse } from "next/og";

export const alt = "SmallDevTool - Every digital problem. One simple solution.";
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
          background: "#0b1b33",
          borderBottom: "24px solid #ff7502",
          color: "#ffffff",
          fontFamily: "sans-serif"
        }}
      >
        <div style={{ fontSize: 44, fontWeight: 700, color: "#ff7502" }}>SmallDevTool</div>
        <div style={{ display: "flex", flexDirection: "column", fontSize: 84, fontWeight: 700, marginTop: 28, lineHeight: 1.1 }}>
          <span>Every digital problem.</span>
          <span>One simple solution.</span>
        </div>
        <div style={{ fontSize: 34, marginTop: 36 }}>Free PDF, image, text and developer tools</div>
      </div>
    ),
    { ...size }
  );
}
