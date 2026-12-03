import { ImageResponse } from "next/og";

export const alt = "Cultre Boat — Everybody loves a good story. We love to build them.";
export const size = {
  width: 1200,
  height: 630,
};
export const contentType = "image/png";

export default function OpenGraphImage() {
  return new ImageResponse(
    <div
      style={{
        width: "100%",
        height: "100%",
        display: "flex",
        flexDirection: "column",
        justifyContent: "space-between",
        padding: "64px 72px",
        backgroundColor: "#FAF7F2",
        color: "#14202B",
        border: "16px solid #2A4862",
      }}
    >
      <div
        style={{
          display: "flex",
          justifyContent: "space-between",
          alignItems: "center",
          fontSize: 22,
          letterSpacing: "0.14em",
          textTransform: "uppercase",
          color: "#566370",
        }}
      >
        <span>DELHI • EST. 2017 • ISSUE 2026</span>
        <span style={{ color: "#B82558" }}>THE STORY ISSUE</span>
      </div>

      <div style={{ display: "flex", flexDirection: "column", gap: "20px" }}>
        <div style={{ display: "flex", alignItems: "baseline", gap: "8px" }}>
          <span style={{ fontSize: 40, fontWeight: 300, color: "#B82558" }}>cultre</span>
          <span
            style={{
              fontSize: 20,
              fontWeight: 700,
              letterSpacing: "0.18em",
              color: "#14202B",
            }}
          >
            BOAT
          </span>
        </div>

        <div
          style={{
            fontSize: 78,
            fontWeight: 900,
            lineHeight: 1.02,
            letterSpacing: "-0.02em",
            display: "flex",
            flexWrap: "wrap",
          }}
        >
          <span>Everybody loves a good&nbsp;</span>
          <span style={{ fontStyle: "italic", color: "#B82558" }}>story.</span>
        </div>
      </div>

      <div
        style={{
          display: "flex",
          justifyContent: "space-between",
          alignItems: "center",
          borderTop: "2px solid #D6CDC2",
          paddingTop: "24px",
          fontSize: 22,
          color: "#4A5866",
        }}
      >
        <span>Brand Strategy • Design • PR • Social</span>
        <span style={{ color: "#2A4862", fontWeight: 700 }}>Green Park, New Delhi</span>
      </div>
    </div>,
    size
  );
}
