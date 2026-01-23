import React from "react";
import { useCurrentFrame, interpolate } from "remotion";
import { COLORS, DIMENSIONS } from "../constants";

interface PhoneMockupProps {
  x: number;
  y: number;
  rotation: number;
  opacity: number;
}

// Static QR code pattern (deterministic)
const QR_PATTERN = [
  1, 1, 1, 0, 1,
  1, 0, 0, 1, 1,
  0, 1, 1, 1, 0,
  1, 1, 0, 0, 1,
  1, 0, 1, 1, 1,
];

// Coral/red color for scanner - matching TheeSIM website
const SCANNER_COLOR = "#FF6B6B";

export const PhoneMockup: React.FC<PhoneMockupProps> = ({
  x,
  y,
  rotation,
  opacity,
}) => {
  const frame = useCurrentFrame();
  const { width, height } = DIMENSIONS.phone;

  // Scanning line animation - moves up and down
  const scanLineY = interpolate(
    frame % 60,
    [0, 30, 60],
    [-70, 70, -70],
    { extrapolateRight: "clamp" }
  );

  // QR code pulse animation
  const qrOpacity = interpolate(
    frame % 60,
    [0, 30, 60],
    [0.6, 1, 0.6],
    { extrapolateRight: "clamp" }
  );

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
      {/* iPhone frame - flat/normal orientation like TheeSIM website */}
      <div
        style={{
          width,
          height,
          background: "#1a1a2e",
          borderRadius: 48,
          padding: 12,
          boxShadow: "0 25px 50px rgba(0,0,0,0.3)",
        }}
      >
        {/* Side buttons */}
        <div
          style={{
            position: "absolute",
            left: -2,
            top: 100,
            width: 4,
            height: 30,
            background: "#2a2a3e",
            borderRadius: "2px 0 0 2px",
          }}
        />
        <div
          style={{
            position: "absolute",
            left: -2,
            top: 150,
            width: 4,
            height: 60,
            background: "#2a2a3e",
            borderRadius: "2px 0 0 2px",
          }}
        />
        <div
          style={{
            position: "absolute",
            right: -2,
            top: 130,
            width: 4,
            height: 50,
            background: "#2a2a3e",
            borderRadius: "0 2px 2px 0",
          }}
        />

        {/* Screen */}
        <div
          style={{
            width: "100%",
            height: "100%",
            background: COLORS.white,
            borderRadius: 38,
            overflow: "hidden",
            display: "flex",
            flexDirection: "column",
            position: "relative",
          }}
        >
          {/* Dynamic Island */}
          <div
            style={{
              position: "absolute",
              top: 12,
              left: "50%",
              transform: "translateX(-50%)",
              width: 100,
              height: 28,
              background: "#000",
              borderRadius: 20,
              zIndex: 10,
            }}
          />

          {/* Home indicator */}
          <div
            style={{
              position: "absolute",
              bottom: 10,
              left: "50%",
              transform: "translateX(-50%)",
              width: 120,
              height: 5,
              background: "rgba(0,0,0,0.2)",
              borderRadius: 3,
              zIndex: 10,
            }}
          />

          {/* Screen content - QR Scanner */}
          <div
            style={{
              flex: 1,
              display: "flex",
              flexDirection: "column",
              alignItems: "center",
              justifyContent: "center",
              padding: 24,
              paddingTop: 60,
            }}
          >
            {/* Camera viewfinder */}
            <div
              style={{
                width: 200,
                height: 200,
                borderRadius: 12,
                position: "relative",
                background: "rgba(0,0,0,0.03)",
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
              }}
            >
              {/* Corner brackets - Top Left */}
              <div
                style={{
                  position: "absolute",
                  top: 0,
                  left: 0,
                  width: 40,
                  height: 40,
                  borderTop: `4px solid ${SCANNER_COLOR}`,
                  borderLeft: `4px solid ${SCANNER_COLOR}`,
                  borderRadius: "8px 0 0 0",
                }}
              />
              {/* Corner brackets - Top Right */}
              <div
                style={{
                  position: "absolute",
                  top: 0,
                  right: 0,
                  width: 40,
                  height: 40,
                  borderTop: `4px solid ${SCANNER_COLOR}`,
                  borderRight: `4px solid ${SCANNER_COLOR}`,
                  borderRadius: "0 8px 0 0",
                }}
              />
              {/* Corner brackets - Bottom Left */}
              <div
                style={{
                  position: "absolute",
                  bottom: 0,
                  left: 0,
                  width: 40,
                  height: 40,
                  borderBottom: `4px solid ${SCANNER_COLOR}`,
                  borderLeft: `4px solid ${SCANNER_COLOR}`,
                  borderRadius: "0 0 0 8px",
                }}
              />
              {/* Corner brackets - Bottom Right */}
              <div
                style={{
                  position: "absolute",
                  bottom: 0,
                  right: 0,
                  width: 40,
                  height: 40,
                  borderBottom: `4px solid ${SCANNER_COLOR}`,
                  borderRight: `4px solid ${SCANNER_COLOR}`,
                  borderRadius: "0 0 8px 0",
                }}
              />

              {/* QR Code */}
              <div
                style={{
                  width: 110,
                  height: 110,
                  padding: 12,
                  background: "#fff",
                  borderRadius: 8,
                  display: "grid",
                  gridTemplateColumns: "repeat(5, 1fr)",
                  gap: 4,
                  opacity: qrOpacity,
                }}
              >
                {QR_PATTERN.map((cell, i) => (
                  <div
                    key={i}
                    style={{
                      background: cell ? "#1a1a2e" : "transparent",
                      borderRadius: 2,
                    }}
                  />
                ))}
              </div>

              {/* Scanning line */}
              <div
                style={{
                  position: "absolute",
                  left: 25,
                  right: 25,
                  height: 3,
                  background: `linear-gradient(90deg, transparent, ${SCANNER_COLOR}, transparent)`,
                  transform: `translateY(${scanLineY}px)`,
                  boxShadow: `0 0 10px ${SCANNER_COLOR}`,
                }}
              />
            </div>

            {/* Text below scanner */}
            <div
              style={{
                marginTop: 32,
                textAlign: "center",
              }}
            >
              <div
                style={{
                  fontSize: 18,
                  fontWeight: 600,
                  color: "#1a1a2e",
                  fontFamily: "Nunito, sans-serif",
                  marginBottom: 6,
                }}
              >
                Point camera at QR code
              </div>
              <div
                style={{
                  fontSize: 14,
                  color: "rgba(0,0,0,0.5)",
                  fontFamily: "Nunito, sans-serif",
                }}
              >
                Scanning automatically...
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
