import { ImageResponse } from "next/og";
import { SITE_CONFIG } from "@/data/content";

export const runtime = "edge";
export const alt = `${SITE_CONFIG.name} — ${SITE_CONFIG.role}`;
export const size = {
  width: 1200,
  height: 630,
};
export const contentType = "image/png";

export default function OpenGraphImage() {
  return new ImageResponse(
    (
      <div
        style={{
          height: "100%",
          width: "100%",
          display: "flex",
          flexDirection: "column",
          justifyContent: "space-between",
          backgroundColor: "#FAFAFA",
          padding: "64px",
          color: "#0F172A",
          border: "1px solid #E5E7EB",
        }}
      >
        <div
          style={{
            display: "flex",
            alignItems: "center",
            justifyContent: "space-between",
            fontSize: "20px",
            color: "#475569",
          }}
        >
          <span style={{ color: "#2563EB", fontWeight: 600 }}>
            {SITE_CONFIG.role}
          </span>
          <span>{SITE_CONFIG.location}</span>
        </div>

        <div style={{ display: "flex", flexDirection: "column", gap: "18px" }}>
          <div
            style={{
              fontSize: "64px",
              fontWeight: 600,
              lineHeight: 1.05,
              letterSpacing: "-0.025em",
            }}
          >
            Sunny Pandey
          </div>
          <div
            style={{
              fontSize: "30px",
              color: "#2563EB",
            }}
          >
            AI &amp; Automation Engineer
          </div>
          <div
            style={{
              fontSize: "22px",
              color: "#475569",
              maxWidth: "900px",
              lineHeight: 1.5,
            }}
          >
            {SITE_CONFIG.seo.description}
          </div>
        </div>

        <div
          style={{
            display: "flex",
            gap: "12px",
            fontSize: "18px",
            color: "#0F172A",
          }}
        >
          {["Voice AI", "RAG Systems", "FastAPI", "n8n", "Power BI"].map(
            (chip) => (
              <div
                key={chip}
                style={{
                  border: "1px solid #E5E7EB",
                  backgroundColor: "#FFFFFF",
                  padding: "8px 18px",
                  borderRadius: "8px",
                }}
              >
                {chip}
              </div>
            )
          )}
        </div>
      </div>
    ),
    { ...size }
  );
}
