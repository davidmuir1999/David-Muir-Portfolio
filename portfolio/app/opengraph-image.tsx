import { ImageResponse } from "next/og";
import { readFile } from "node:fs/promises";
import { join } from "node:path";

// Preview card shown when the site link is shared on LinkedIn, Slack, iMessage etc.
export const alt = "David Muir, Software Engineer: secure, auditable software for regulated industries";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export default async function OpengraphImage() {
  const photo = await readFile(join(process.cwd(), "src/assets/og-headshot.jpg"));
  const photoSrc = `data:image/jpeg;base64,${photo.toString("base64")}`;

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
          background: "linear-gradient(135deg, #0b1220 0%, #0a0a0a 60%, #0f1b33 100%)",
          color: "#f1f5f9",
        }}
      >
        <img
          src={photoSrc}
          width={340}
          height={340}
          alt=""
          style={{ borderRadius: 9999, border: "6px solid #1e293b" }}
        />
        <div style={{ display: "flex", flexDirection: "column", flex: 1 }}>
          <div style={{ fontSize: 30, color: "#60a5fa", fontWeight: 600, marginBottom: 12 }}>
            Software Engineer · Edinburgh
          </div>
          <div style={{ fontSize: 76, fontWeight: 800, letterSpacing: -2, lineHeight: 1 }}>
            David Muir
          </div>
          <div style={{ fontSize: 40, color: "#cbd5e1", marginTop: 24, lineHeight: 1.25 }}>
            Secure, auditable software for regulated industries.
          </div>
          <div style={{ fontSize: 24, color: "#94a3b8", marginTop: 32 }}>
            Fintech · Pensions · HealthTech — C#/.NET, TypeScript, React
          </div>
        </div>
      </div>
    ),
    size,
  );
}
