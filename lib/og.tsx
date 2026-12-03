import { readFile } from "node:fs/promises";
import path from "node:path";
import { ImageResponse } from "next/og";
import { SITE } from "./site";

export const ogSize = { width: 1200, height: 630 };

/** Shared social-share card: logo, page title and a short line, on the site's paper background. */
export async function renderOg({ eyebrow, title }: { eyebrow: string; title: string }) {
  const logo = await readFile(path.join(process.cwd(), "public/logo.png"));
  const logoSrc = `data:image/png;base64,${logo.toString("base64")}`;
  const host = new URL(SITE.url).host;

  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          justifyContent: "space-between",
          background: "#F7F6F2",
          padding: "72px 80px",
          color: "#111318",
          fontFamily: "sans-serif",
        }}
      >
        <div style={{ display: "flex", alignItems: "center", gap: 20 }}>
          <div
            style={{
              width: 76,
              height: 76,
              borderRadius: 18,
              background: "#000",
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              overflow: "hidden",
            }}
          >
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src={logoSrc} width={96} height={96} alt="" />
          </div>
          <div style={{ fontSize: 34, fontWeight: 600, display: "flex" }}>
            Orixen<span style={{ color: "#5D6370" }}>&nbsp;Digital</span>
          </div>
        </div>

        <div style={{ display: "flex", flexDirection: "column" }}>
          <div style={{ fontSize: 26, color: "#1747C6", letterSpacing: 1 }}>{eyebrow}</div>
          <div style={{ fontSize: 64, fontWeight: 600, lineHeight: 1.08, marginTop: 18, letterSpacing: -1.5, maxWidth: 1000 }}>
            {title}
          </div>
        </div>

        <div style={{ display: "flex", justifyContent: "space-between", fontSize: 24, color: "#5D6370" }}>
          <span>
            {SITE.city}, {SITE.country}
          </span>
          <span>{host}</span>
        </div>
      </div>
    ),
    ogSize,
  );
}
