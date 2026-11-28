import { ImageResponse } from "next/og";

export const alt =
  "Marcelo Torres. Bienes raíces industriales, performance marketing y software con IA.";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";
export const dynamic = "force-static";

export default function OpenGraphImage() {
  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          justifyContent: "space-between",
          background: "#10120f",
          color: "#efe8d8",
          padding: "72px",
        }}
      >
        <div style={{ display: "flex", fontSize: 22, letterSpacing: 3 }}>
          marcelo.ooo
        </div>
        <div style={{ display: "flex", flexDirection: "column" }}>
          <div style={{ display: "flex", fontSize: 92, lineHeight: 0.95 }}>
            Marcelo Torres
          </div>
          <div
            style={{
              display: "flex",
              marginTop: 28,
              fontSize: 32,
              lineHeight: 1.35,
              color: "#b7b1a4",
              maxWidth: 860,
            }}
          >
            Bienes raíces industriales, performance marketing y software con IA.
          </div>
        </div>
        <div style={{ display: "flex", alignItems: "flex-end", gap: 14 }}>
          <div style={{ width: 92, height: 46, border: "2px solid #efe8d8" }} />
          <div style={{ width: 52, height: 86, border: "2px solid #efe8d8" }} />
          <div style={{ width: 150, height: 54, border: "2px solid #e39a4a" }} />
          <div style={{ width: 188, height: 42, border: "2px solid #efe8d8" }} />
        </div>
      </div>
    ),
    { ...size },
  );
}
