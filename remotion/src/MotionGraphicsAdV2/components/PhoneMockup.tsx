import React from "react";
import { useCurrentFrame, interpolate } from "remotion";
import { COLORS, DIMENSIONS } from "../constants";

interface PhoneMockupProps {
  x: number;
  y: number;
  rotation: number;
  opacity: number;
}

const QR_PATTERN = [
  1, 1, 1, 0, 1,
  1, 0, 0, 1, 1,
  0, 1, 1, 1, 0,
  1, 1, 0, 0, 1,
  1, 0, 1, 1, 1,
];

export const PhoneMockup: React.FC<PhoneMockupProps> = ({
  x,
  y,
  rotation,
  opacity,
}) => {
  const frame = useCurrentFrame();
  const { width, height } = DIMENSIONS.phone;

  const scanLineY = interpolate(frame % 60, [0, 30, 60], [-60, 60, -60], { extrapolateRight: "clamp" });
  const qrOpacity = interpolate(frame % 60, [0, 30, 60], [0.7, 1, 0.7], { extrapolateRight: "clamp" });

  return (
    <div
      style={{
        position: "absolute",
        left: x,
        top: y,
        opacity,
        zIndex: 10,
      }}
    >
      {/* Phone frame - clean dark */}
      <div
        style={{
          width,
          height,
          background: "#1C1C1E",
          borderRadius: 44,
          padding: 10,
          boxShadow: "0 20px 40px rgba(0,0,0,0.2)",
        }}
      >
        {/* Side buttons */}
        <div style={{ position: "absolute", left: -2, top: 90, width: 3, height: 26, background: "#3A3A3C", borderRadius: "2px 0 0 2px" }} />
        <div style={{ position: "absolute", left: -2, top: 130, width: 3, height: 50, background: "#3A3A3C", borderRadius: "2px 0 0 2px" }} />
        <div style={{ position: "absolute", right: -2, top: 110, width: 3, height: 40, background: "#3A3A3C", borderRadius: "0 2px 2px 0" }} />

        {/* Screen */}
        <div
          style={{
            width: "100%",
            height: "100%",
            background: COLORS.surface,
            borderRadius: 36,
            overflow: "hidden",
            position: "relative",
          }}
        >
          {/* Dynamic Island */}
          <div
            style={{
              position: "absolute",
              top: 10,
              left: "50%",
              transform: "translateX(-50%)",
              width: 90,
              height: 24,
              background: "#000",
              borderRadius: 16,
              zIndex: 10,
            }}
          />

          {/* Home indicator */}
          <div
            style={{
              position: "absolute",
              bottom: 8,
              left: "50%",
              transform: "translateX(-50%)",
              width: 100,
              height: 4,
              background: COLORS.border,
              borderRadius: 2,
              zIndex: 10,
            }}
          />

          {/* QR Scanner content */}
          <div
            style={{
              height: "100%",
              display: "flex",
              flexDirection: "column",
              alignItems: "center",
              justifyContent: "center",
              padding: 20,
              paddingTop: 50,
            }}
          >
            {/* Viewfinder */}
            <div
              style={{
                width: 180,
                height: 180,
                borderRadius: 12,
                position: "relative",
                background: COLORS.accentLight,
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
              }}
            >
              {/* Corner brackets */}
              {[
                { top: 0, left: 0, borderTop: true, borderLeft: true, radius: "8px 0 0 0" },
                { top: 0, right: 0, borderTop: true, borderRight: true, radius: "0 8px 0 0" },
                { bottom: 0, left: 0, borderBottom: true, borderLeft: true, radius: "0 0 0 8px" },
                { bottom: 0, right: 0, borderBottom: true, borderRight: true, radius: "0 0 8px 0" },
              ].map((c, i) => (
                <div
                  key={i}
                  style={{
                    position: "absolute",
                    ...(c.top !== undefined && { top: c.top }),
                    ...(c.bottom !== undefined && { bottom: c.bottom }),
                    ...(c.left !== undefined && { left: c.left }),
                    ...(c.right !== undefined && { right: c.right }),
                    width: 32,
                    height: 32,
                    ...(c.borderTop && { borderTop: `3px solid ${COLORS.accent}` }),
                    ...(c.borderBottom && { borderBottom: `3px solid ${COLORS.accent}` }),
                    ...(c.borderLeft && { borderLeft: `3px solid ${COLORS.accent}` }),
                    ...(c.borderRight && { borderRight: `3px solid ${COLORS.accent}` }),
                    borderRadius: c.radius,
                  }}
                />
              ))}

              {/* QR Code */}
              <div
                style={{
                  width: 90,
                  height: 90,
                  padding: 10,
                  background: COLORS.white,
                  borderRadius: 8,
                  display: "grid",
                  gridTemplateColumns: "repeat(5, 1fr)",
                  gap: 3,
                  opacity: qrOpacity,
                }}
              >
                {QR_PATTERN.map((cell, i) => (
                  <div key={i} style={{ background: cell ? COLORS.text : "transparent", borderRadius: 2 }} />
                ))}
              </div>

              {/* Scan line */}
              <div
                style={{
                  position: "absolute",
                  left: 16,
                  right: 16,
                  height: 2,
                  background: COLORS.accent,
                  transform: `translateY(${scanLineY}px)`,
                }}
              />
            </div>

            {/* Text */}
            <div style={{ marginTop: 24, textAlign: "center" }}>
              <div style={{ fontSize: 16, fontWeight: 600, color: COLORS.text, fontFamily: "Syne, sans-serif", marginBottom: 4 }}>
                Scan to activate
              </div>
              <div style={{ fontSize: 13, color: COLORS.textMuted, fontFamily: "Syne, sans-serif" }}>
                Ready in seconds
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
