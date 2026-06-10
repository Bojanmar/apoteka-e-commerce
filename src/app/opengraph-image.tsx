import { ImageResponse } from "next/og";

export const alt = "Apoteka Kalitea Plus";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export default function OpenGraphImage() {
  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          background: "#FBF8F4",
          color: "#1F2A44",
          padding: "64px 76px",
          position: "relative",
        }}
      >
        <div
          style={{
            position: "absolute",
            inset: "34px",
            border: "1px solid #D7C9B7",
            display: "flex",
          }}
        />
        <div style={{ display: "flex", flexDirection: "column", justifyContent: "space-between", width: "100%" }}>
          <div style={{ display: "flex", alignItems: "center", gap: "18px", color: "#6F8F72", fontSize: 18, letterSpacing: 5 }}>
            APOTEKARSKA USTANOVA
            <span style={{ width: 110, height: 1, background: "#B8892F", display: "flex" }} />
          </div>
          <div style={{ display: "flex", flexDirection: "column" }}>
            <div style={{ fontSize: 92, fontWeight: 300, letterSpacing: -5 }}>KALITEA</div>
            <div style={{ marginTop: 12, fontSize: 34, color: "#B8892F", fontStyle: "italic" }}>plus +</div>
            <div style={{ marginTop: 34, maxWidth: 820, fontSize: 28, lineHeight: 1.4, color: "#5F5A52" }}>
              Online apoteka uz jasan izbor proizvoda i podršku farmaceuta.
            </div>
          </div>
          <div style={{ display: "flex", gap: "28px", fontSize: 17, color: "#6F8F72" }}>
            <span>Sigurna porudžbina</span>
            <span>Stručni savet</span>
            <span>Dostava širom Srbije</span>
          </div>
        </div>
      </div>
    ),
    size
  );
}
