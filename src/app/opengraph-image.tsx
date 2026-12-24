import { ImageResponse } from "next/og";
import { site } from "@/data/site";

export const alt = `${site.name} — ${site.role} · San Juan, Argentina`;
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export default function OpenGraphImage() {
  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          justifyContent: "space-between",
          backgroundImage:
            "linear-gradient(168deg, #040920 45%, #13227a 68%, #3355e6 88%, #a4b2fa 108%)",
          padding: "64px 72px",
        }}
      >
        <div
          style={{
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            width: 72,
            height: 72,
            borderRadius: 18,
            background: "#ffffff",
            color: "#0b1030",
            fontSize: 40,
            fontWeight: 600,
          }}
        >
          J
        </div>

        <div
          style={{
            display: "flex",
            flexDirection: "column",
            gap: 18,
          }}
        >
          <div
            style={{
              display: "flex",
              fontSize: 22,
              letterSpacing: "0.14em",
              textTransform: "uppercase",
              color: "#d5dbff",
            }}
          >
            Portfolio
          </div>
          <div
            style={{
              display: "flex",
              fontSize: 72,
              lineHeight: 1.05,
              fontWeight: 500,
              color: "#ffffff",
              letterSpacing: "-0.03em",
            }}
          >
            {site.name}
          </div>
          <div
            style={{
              display: "flex",
              fontSize: 34,
              color: "#ffffff",
            }}
          >
            {site.role}
          </div>
          <div
            style={{
              display: "flex",
              marginTop: 8,
              fontSize: 24,
              color: "#d5dbff",
              maxWidth: 820,
              lineHeight: 1.4,
            }}
          >
            {`Desarrollo, datos, automatización, infraestructura y soporte · ${site.location}`}
          </div>
        </div>
      </div>
    ),
    { ...size },
  );
}
