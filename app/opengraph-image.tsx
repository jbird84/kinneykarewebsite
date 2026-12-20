import { ImageResponse } from "next/og";
import { readFile } from "node:fs/promises";
import { join } from "node:path";
import { SITE, formatPrice } from "./lib/site";

export const dynamic = "force-static";

// The picture shown when a KinneyKare link is shared in a text or on Facebook
export const alt = `${SITE.name}: computer and iPhone repair in ${SITE.address.city}, MO`;
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export default async function Image() {
  const logo = await readFile(join(process.cwd(), "public/images/logo.png"));
  const logoSrc = `data:image/png;base64,${logo.toString("base64")}`;

  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          alignItems: "center",
          gap: 64,
          padding: "0 88px",
          background: "#0b1220",
          backgroundImage:
            "linear-gradient(to right, rgba(56,182,255,0.08) 1px, transparent 1px), linear-gradient(to bottom, rgba(56,182,255,0.08) 1px, transparent 1px)",
          backgroundSize: "48px 48px",
          color: "#e8eef6",
          fontFamily: "sans-serif",
        }}
      >
        <img src={logoSrc} width={300} height={300} alt="" />
        <div style={{ display: "flex", flexDirection: "column", flex: 1 }}>
          <div style={{ fontSize: 24, letterSpacing: 6, color: "#38b6ff" }}>
            {`${SITE.address.city.toUpperCase()}, MO · SINCE ${SITE.founded}`}
          </div>
          <div style={{ fontSize: 66, lineHeight: 1.08, marginTop: 20, color: "#ffffff" }}>
            Computer and iPhone repair
          </div>
          <div style={{ fontSize: 30, marginTop: 28, color: "#9aa8bc" }}>
            {`Mac · Windows · iPhone · ${formatPrice(SITE.diagnosticFee)} diagnostic`}
          </div>
          <div style={{ fontSize: 34, marginTop: 36, color: "#38b6ff" }}>{SITE.phone}</div>
        </div>
      </div>
    ),
    size,
  );
}
