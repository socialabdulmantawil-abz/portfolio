import { ImageResponse } from "next/og";

export const alt = "Abdul E. Mantawil - Full-Stack Developer";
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
          display: "flex",
          width: "100%",
          height: "100%",
          padding: 72,
          backgroundColor: "#0d1726",
          color: "#f4f6fa",
        }}
      >
        <div
          style={{
            display: "flex",
            flexDirection: "column",
            justifyContent: "space-between",
            width: "100%",
          }}
        >
          <div
            style={{
              display: "flex",
              alignItems: "center",
              gap: 12,
              color: "#a5d0c6",
              fontSize: 22,
              fontWeight: 600,
              letterSpacing: "0.08em",
            }}
          >
            <div
              style={{
                width: 12,
                height: 12,
                borderRadius: 6,
                backgroundColor: "#70b5aa",
              }}
            />
            PORTFOLIO
          </div>

          <div style={{ display: "flex", flexDirection: "column", gap: 18 }}>
            <div
              style={{
                fontSize: 72,
                fontWeight: 700,
                letterSpacing: "-0.04em",
              }}
            >
              Abdul E. Mantawil
            </div>
            <div style={{ color: "#aab8c9", fontSize: 32 }}>
              Full-Stack Developer
            </div>
          </div>

          <div
            style={{
              display: "flex",
              alignItems: "center",
              gap: 12,
              color: "#aab8c9",
              fontSize: 22,
            }}
          >
            <div
              style={{
                width: 48,
                height: 2,
                backgroundColor: "#70b5aa",
              }}
            />
            Reliable, user-focused software
          </div>
        </div>

        <div
          style={{
            position: "absolute",
            top: 60,
            right: 60,
            display: "flex",
            width: 280,
            height: 280,
            alignItems: "center",
            justifyContent: "center",
            border: "1px solid #3a4d67",
            borderRadius: 140,
          }}
        >
          <div
            style={{
              display: "flex",
              width: 168,
              height: 168,
              alignItems: "center",
              justifyContent: "center",
              border: "1px solid #3a4d67",
              borderRadius: 84,
              backgroundColor: "#1b2a40",
              color: "#70b5aa",
              fontFamily: "monospace",
              fontSize: 68,
              fontWeight: 600,
              letterSpacing: "-0.08em",
            }}
          >
            AM
          </div>
        </div>
      </div>
    ),
    size
  );
}
