import { ImageResponse } from "next/og";
import { hero, seo } from "@/data/site";

export const alt = seo.title;
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

// ImageResponse cannot load Cormorant without bundling a TTF or a network fetch, so it renders with
// the bundled default sans (Cyrillic-capable). Add a Cormorant .ttf via `fonts` to get the serif look.
export default function Image() {
  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          justifyContent: "space-between",
          background: "#F7F2EC",
          color: "#1E1A17",
          padding: 80,
        }}
      >
        <div style={{ display: "flex", fontSize: 28, letterSpacing: 6, textTransform: "uppercase", color: "#6F655C" }}>
          — {seo.tagline}
        </div>
        <div style={{ display: "flex", flexDirection: "column" }}>
          <div style={{ display: "flex", fontSize: 150, lineHeight: 1, letterSpacing: -4 }}>Beauty Lab</div>
          <div style={{ display: "flex", marginTop: 28, fontSize: 44, color: "#6F655C" }}>
            {hero.titleLines.map((l) => l.text).join(" ")}
          </div>
        </div>
        <div style={{ display: "flex", width: 120, height: 2, background: "#B08D57" }} />
      </div>
    ),
    size,
  );
}
