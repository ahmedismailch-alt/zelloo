import { ImageResponse } from "next/og";

export const alt = "Zelloo – Bestellsystem für Restaurants und Cafés in der Schweiz";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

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
          background: "#ffffff",
          color: "#111111",
          padding: 72,
        }}
      >
        <div
          style={{
            display: "flex",
            fontSize: 44,
            fontWeight: 800,
            letterSpacing: 2,
            color: "#c41e24",
          }}
        >
          ZELLOO.CH
        </div>
        <div style={{ display: "flex", flexDirection: "column" }}>
          <div
            style={{
              display: "flex",
              fontSize: 84,
              fontWeight: 800,
              lineHeight: 1.05,
              maxWidth: 1000,
            }}
          >
            Nie mehr eine Bestellung verpassen.
          </div>
          <div
            style={{
              display: "flex",
              marginTop: 28,
              fontSize: 44,
              fontWeight: 700,
              color: "#c41e24",
            }}
          >
            Fixer Preis. 0% Kommission.
          </div>
        </div>
        <div style={{ display: "flex", fontSize: 32, color: "#555555" }}>
          Bestellsystem für Restaurants und Cafés in der Schweiz
        </div>
      </div>
    ),
    { ...size }
  );
}
