import { ImageResponse } from "next/og";

export const runtime = "edge";

const technologies = [
  "Next.js",
  "NestJS",
  "PostgreSQL",
  "TypeScript",
  "Node.js",
];

export async function GET() {
  return new ImageResponse(
    <div
      style={{
        background: "#020617",
        color: "#f8fafc",
        display: "flex",
        flexDirection: "column",
        height: "100%",
        justifyContent: "space-between",
        padding: "72px 84px",
        position: "relative",
        width: "100%",
      }}
    >
      <div
        style={{
          background: "rgba(16, 185, 129, 0.14)",
          borderRadius: "9999px",
          filter: "blur(70px)",
          height: "280px",
          position: "absolute",
          right: "-40px",
          top: "-80px",
          width: "420px",
        }}
      />
      <div
        style={{
          border: "2px solid rgba(16, 185, 129, 0.3)",
          borderRadius: "28px",
          bottom: "28px",
          left: "28px",
          position: "absolute",
          right: "28px",
          top: "28px",
        }}
      />

      <div
        style={{
          display: "flex",
          flexDirection: "column",
          position: "relative",
        }}
      >
        <div
          style={{
            alignItems: "center",
            color: "#6ee7b7",
            display: "flex",
            fontSize: 24,
            fontWeight: 600,
            gap: 12,
            letterSpacing: "0.08em",
            textTransform: "uppercase",
          }}
        >
          <span
            style={{
              background: "#34d399",
              borderRadius: "9999px",
              display: "flex",
              height: 12,
              width: 12,
            }}
          />
          Product Engineer
        </div>
        <div
          style={{
            color: "#f8fafc",
            display: "flex",
            fontSize: 76,
            fontWeight: 700,
            letterSpacing: "-0.04em",
            lineHeight: 1,
            marginTop: 28,
          }}
        >
          Huzaifa Bashir
        </div>
        <div
          style={{
            color: "#a1a1aa",
            display: "flex",
            fontSize: 32,
            marginTop: 24,
          }}
        >
          Full Stack Engineer — Next.js, NestJS &amp; PostgreSQL
        </div>
      </div>

      <div style={{ display: "flex", gap: 16, position: "relative" }}>
        {technologies.map((technology) => (
          <div
            key={technology}
            style={{
              background: "rgba(24, 24, 27, 0.88)",
              border: "1px solid rgba(63, 63, 70, 0.9)",
              borderRadius: "9999px",
              color: "#d4d4d8",
              display: "flex",
              fontSize: 22,
              padding: "14px 22px",
            }}
          >
            {technology}
          </div>
        ))}
      </div>
    </div>,
    {
      height: 630,
      width: 1200,
    },
  );
}
