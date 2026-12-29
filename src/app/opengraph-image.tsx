import { readFile } from "node:fs/promises";
import path from "node:path";
import { ImageResponse } from "next/og";

export const alt = "Spendly — Personal expense manager";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export default async function OpengraphImage() {
  const logoBuffer = await readFile(
    path.join(process.cwd(), "public", "brand", "logo.png"),
  );
  const logoSrc = `data:image/png;base64,${logoBuffer.toString("base64")}`;

  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          justifyContent: "center",
          padding: "80px",
          background: "#F4F4F4",
          color: "#0B1220",
          fontFamily: "sans-serif",
        }}
      >
        <div style={{ display: "flex", alignItems: "center", gap: 24 }}>
          <img
            src={logoSrc}
            alt=""
            width={96}
            height={96}
            style={{ borderRadius: 24 }}
          />
          <div style={{ fontSize: 44, fontWeight: 700 }}>Spendly</div>
        </div>
        <div
          style={{
            marginTop: 40,
            fontSize: 72,
            fontWeight: 700,
            lineHeight: 1.1,
            letterSpacing: "-0.02em",
          }}
        >
          Know where your money goes.
        </div>
        <div
          style={{
            marginTop: 28,
            fontSize: 32,
            color: "#5B6475",
            lineHeight: 1.35,
          }}
        >
          Track income, expenses, and budgets in one calm place.
        </div>
        <div
          style={{
            marginTop: 44,
            display: "flex",
            gap: 16,
            fontSize: 24,
            fontWeight: 600,
            color: "#3157EA",
          }}
        >
          <span>Budgets</span>
          <span>·</span>
          <span>Statistics</span>
          <span>·</span>
          <span>Savings goals</span>
          <span>·</span>
          <span>Cloud sync</span>
        </div>
      </div>
    ),
    { ...size },
  );
}
