import { ImageResponse } from "next/og";
import { projects, workStack } from "@/data/projects";
import { previewFonts } from "@/utils/seo";

export const alt = "Case study by Knowledge Okhakumhe";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

/** Tile colours from app/globals.css, matching each case's home-page card. */
const TONES = {
  emerald: { bg: "#0e6b52", ink: "#ffffff" },
  brass: { bg: "#c59a50", ink: "#16181b" },
  ink: { bg: "#16181b", ink: "#ffffff" },
  mint: { bg: "#7fb8a4", ink: "#16181b" },
  sand: { bg: "#d9cfbe", ink: "#16181b" },
};
const ORDER = ["emerald", "brass", "ink", "mint", "sand"];

export function generateStaticParams() {
  return projects.map((project) => ({ id: project.id }));
}

/** One link-preview card per case: the case's tile colour, its name and what it is. */
export default async function Image({ params }) {
  const { id } = await params;
  const index = projects.findIndex((item) => item.id === id);
  const project = projects[index] ?? projects[0];
  const toneName =
    workStack.find((item) => item.id === project.id)?.tone ?? ORDER[index % ORDER.length];
  const tone = TONES[toneName];
  const label = project.serviceLine ?? project.domain?.split("·")[0].trim();
  const fonts = await previewFonts();
  const nameSize = project.name.length > 14 ? 110 : 140;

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
          background: tone.bg,
          color: tone.ink,
          position: "relative",
        }}
      >
        <div
          style={{
            position: "absolute",
            right: -160,
            top: 40,
            width: 560,
            height: 560,
            borderRadius: 560,
            border: `2px solid ${tone.ink}40`,
            display: "flex",
          }}
        />
        <div style={{ display: "flex", justifyContent: "space-between", fontSize: 26, letterSpacing: 2 }}>
          <span>CASE {project.index}</span>
          {label ? <span>{label.toUpperCase()}</span> : null}
        </div>
        <div style={{ display: "flex", flexDirection: "column" }}>
          <div
            style={{
              display: "flex",
              fontFamily: "Archivo",
              fontWeight: 700,
              fontSize: nameSize,
              lineHeight: 0.9,
              letterSpacing: -2,
            }}
          >
            {project.name.toUpperCase()}
          </div>
          <div style={{ display: "flex", marginTop: 28, fontFamily: "Playfair", fontSize: 44 }}>
            {project.subtitle}
          </div>
        </div>
        <div style={{ display: "flex", fontFamily: "Playfair", fontSize: 30 }}>Knowledge Okhakumhe</div>
      </div>
    ),
    { ...size, fonts }
  );
}
