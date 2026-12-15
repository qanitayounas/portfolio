import { ImageResponse } from "next/og";
import { profile } from "@/data/site";

export const alt = `${profile.name} | Full Stack Engineer`;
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
          justifyContent: "space-between",
          padding: 72,
          background: "#f7f6f2",
          color: "#15151c",
          fontFamily: "sans-serif",
        }}
      >
        <div style={{ display: "flex", alignItems: "center", gap: 18 }}>
          <div
            style={{
              width: 64,
              height: 64,
              borderRadius: 16,
              background: "#15151c",
              color: "#f7f6f2",
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              fontSize: 26,
              fontWeight: 700,
            }}
          >
            QY
          </div>
          <div style={{ fontSize: 26, color: "#6b6b78" }}>{profile.availability}</div>
        </div>
        <div style={{ display: "flex", flexDirection: "column" }}>
          <div style={{ fontSize: 76, fontWeight: 600, letterSpacing: -3, lineHeight: 1.05 }}>
            {profile.name}
          </div>
          <div style={{ fontSize: 36, marginTop: 18, color: "#5b45f5" }}>
            Full Stack Engineer · React · Next.js · TypeScript · Node.js
          </div>
        </div>
      </div>
    ),
    size,
  );
}
