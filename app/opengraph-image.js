import { ImageResponse } from "next/og";
import { previewFonts } from "@/utils/seo";

export const alt = "Knowledge Okhakumhe, backend and AI development partner";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

const STONE = "#f5f2ec";
const INK = "#16181b";
const EMERALD = "#0e6b52";

/** The site's link-preview card: stone ground, emerald accent, the hero line. */
export default async function Image() {
  const fonts = await previewFonts();
  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          justifyContent: "space-between",
          padding: "72px 80px",
          background: STONE,
          color: INK,
          position: "relative",
        }}
      >
        <div
          style={{
            position: "absolute",
            right: -140,
            top: -60,
            width: 620,
            height: 620,
            borderRadius: 620,
            border: `2px solid ${EMERALD}33`,
            display: "flex",
          }}
        />
        <div
          style={{
            position: "absolute",
            right: -20,
            top: 60,
            width: 380,
            height: 380,
            borderRadius: 380,
            border: `2px solid ${EMERALD}22`,
            display: "flex",
          }}
        />
        <div style={{ display: "flex", fontFamily: "Playfair", fontSize: 40, color: EMERALD }}>
          Knowledge Okhakumhe
        </div>
        <div style={{ display: "flex", flexDirection: "column" }}>
          <div
            style={{
              display: "flex",
              flexDirection: "column",
              fontFamily: "Archivo",
              fontWeight: 700,
              fontSize: 150,
              lineHeight: 0.9,
              letterSpacing: -3,
            }}
          >
            <span>PRODUCTS THAT</span>
            <span style={{ fontFamily: "Playfair", fontWeight: 300, letterSpacing: -4 }}>ship</span>
          </div>
          <div style={{ display: "flex", marginTop: 36, fontFamily: "Playfair", fontSize: 36, color: "#5e625f" }}>
            Backend, payments and AI features for startups and agencies
          </div>
        </div>
        <div style={{ display: "flex", alignItems: "center", gap: 16, fontSize: 24, color: EMERALD }}>
          <div style={{ width: 14, height: 14, borderRadius: 14, background: EMERALD, display: "flex" }} />
          Paid pilot, then a monthly retainer
        </div>
      </div>
    ),
    { ...size, fonts }
  );
}
