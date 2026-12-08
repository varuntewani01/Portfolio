import { ImageResponse } from "next/og";
import { content } from "@/content/content";

export const alt = content.site.title;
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
          justifyContent: "flex-end",
          padding: 80,
          background: "#050507",
          backgroundImage:
            "radial-gradient(circle at 78% 38%, rgba(139,92,246,0.55) 0%, rgba(34,211,238,0.18) 18%, rgba(5,5,7,0) 46%)",
          color: "#E6E8EC",
          fontFamily: "sans-serif",
        }}
      >
        <div
          style={{
            position: "absolute",
            right: 150,
            top: 90,
            width: 330,
            height: 330,
            borderRadius: 999,
            border: "2px solid rgba(34,211,238,0.55)",
            display: "flex",
          }}
        />
        <div
          style={{
            position: "absolute",
            right: 90,
            top: 150,
            width: 450,
            height: 210,
            borderRadius: 999,
            border: "1.5px solid rgba(34,211,238,0.3)",
            display: "flex",
          }}
        />
        <div style={{ display: "flex", fontSize: 24, letterSpacing: 8, color: "#22D3EE" }}>{content.site.role.toUpperCase()}</div>
        <div style={{ display: "flex", fontSize: 92, fontWeight: 700, letterSpacing: 6, marginTop: 18 }}>{content.site.wordmark}</div>
        <div style={{ display: "flex", fontSize: 36, color: "#A0A6B1", marginTop: 14 }}>{content.site.tagline}</div>
      </div>
    ),
    size,
  );
}
