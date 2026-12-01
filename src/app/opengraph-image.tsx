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
          backgroundColor: "#05060A",
          padding: "64px",
          color: "#F5F7FF",
          backgroundImage:
            "radial-gradient(circle at 85% 20%, rgba(124,92,255,0.28), transparent 45%), radial-gradient(circle at 15% 85%, rgba(34,211,238,0.22), transparent 45%)",
        }}
      >
        <div
          style={{
            display: "flex",
            alignItems: "center",
            gap: "16px",
            fontSize: "22px",
            color: "#9AA3B8",
          }}
        >
          <div
            style={{
              width: "44px",
              height: "44px",
              borderRadius: "999px",
              background: "linear-gradient(135deg, #7C5CFF 0%, #22D3EE 100%)",
              color: "#05060A",
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              fontWeight: 700,
              fontSize: "18px",
            }}
          >
            SP
          </div>
          <span>{SITE_CONFIG.location}</span>
        </div>

        <div style={{ display: "flex", flexDirection: "column", gap: "18px" }}>
          <div
            style={{
              fontSize: "64px",
              fontWeight: 700,
              lineHeight: 1.05,
              letterSpacing: "-0.03em",
            }}
          >
            Sunny Pandey
          </div>
          <div
            style={{
              fontSize: "34px",
              fontWeight: 600,
              color: "#22D3EE",
            }}
          >
            AI &amp; Automation Engineer
          </div>
          <div
            style={{
              fontSize: "24px",
              color: "#9AA3B8",
              maxWidth: "900px",
              lineHeight: 1.4,
            }}
          >
            {SITE_CONFIG.positioning}
          </div>
        </div>

        <div
          style={{
            display: "flex",
            gap: "16px",
            fontSize: "18px",
            color: "#F5F7FF",
          }}
        >
          {["Voice AI", "RAG Systems", "FastAPI", "n8n", "Power BI"].map(
            (chip) => (
              <div
                key={chip}
                style={{
                  border: "1px solid rgba(255,255,255,0.16)",
                  backgroundColor: "rgba(13,15,24,0.85)",
                  padding: "10px 20px",
                  borderRadius: "999px",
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
