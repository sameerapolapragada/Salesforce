import { ImageResponse } from "next/og";

export const ogSize = {
  width: 1200,
  height: 630,
};

export const ogContentType = "image/png";

export function createOgImage() {
  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          justifyContent: "space-between",
          background: "#FAF8F5",
          color: "#171A23",
          padding: "72px",
        }}
      >
        <div
          style={{
            display: "flex",
            fontSize: 18,
            letterSpacing: "0.22em",
            textTransform: "uppercase",
            color: "#165B60",
          }}
        >
          Salesforce Consultant
        </div>
        <div style={{ display: "flex", flexDirection: "column" }}>
          <div
            style={{
              display: "flex",
              fontSize: 68,
              lineHeight: 1.05,
              letterSpacing: "-0.03em",
            }}
          >
            Sameera Polapragada
          </div>
          <div
            style={{
              display: "flex",
              marginTop: 24,
              fontSize: 28,
              lineHeight: 1.4,
              color: "#62676F",
              maxWidth: 780,
            }}
          >
            Independent Salesforce consulting for teams who want the platform to match how
            they work.
          </div>
        </div>
        <div style={{ display: "flex", width: 72, height: 2, background: "#165B60" }} />
      </div>
    ),
    ogSize,
  );
}
