import { ImageResponse } from "next/og";

export const alt = "Om Swasthe Astu: Bali tours for Indian travellers by local Balinese families";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export default function OG() {
  return new ImageResponse(
    (
      <div
        style={{
          width: "100%", height: "100%", display: "flex", flexDirection: "column", alignItems: "center", justifyContent: "center",
          background: "linear-gradient(180deg, #3a2d6b 0%, #d9617a 50%, #ffd68a 100%)", color: "white", fontSize: 90, fontWeight: 700,
        }}
      >
        <div style={{ display: "flex" }}>Om Swasthe Astu</div>
        <div style={{ display: "flex", fontSize: 40, marginTop: 20 }}>Bali tours for Indians, by Balinese families</div>
        <div style={{ display: "flex", fontSize: 32, marginTop: 30, color: "#1f4d36", background: "#f2a516", padding: "10px 30px", borderRadius: 40 }}>
          BaliBhraman.com
        </div>
      </div>
    ),
    size
  );
}
