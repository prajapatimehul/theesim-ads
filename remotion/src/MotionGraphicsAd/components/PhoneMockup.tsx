import React from "react";
import { COLORS, DIMENSIONS } from "../constants";

interface PhoneMockupProps {
  x: number;
  y: number;
  rotation: number;
  opacity: number;
}

export const PhoneMockup: React.FC<PhoneMockupProps> = ({
  x,
  y,
  rotation,
  opacity,
}) => {
  const { width, height } = DIMENSIONS.phone;

  return (
    <div
      style={{
        position: "absolute",
        left: x,
        top: y,
        perspective: "1200px",
        opacity,
        zIndex: 10,
      }}
    >
      {/* iPhone frame with 3D tilt */}
      <div
        style={{
          width,
          height,
          background: "#1a1a1a",
          borderRadius: 40,
          padding: 8,
          boxShadow: "0 30px 60px rgba(0,0,0,0.4), -20px 20px 40px rgba(0,0,0,0.2)",
          transform: `rotateY(-15deg) rotateX(5deg) rotate(${rotation}deg)`,
          transformStyle: "preserve-3d",
        }}
      >
        {/* Screen */}
        <div
          style={{
            width: "100%",
            height: "100%",
            background: COLORS.white,
            borderRadius: 32,
            overflow: "hidden",
            display: "flex",
            flexDirection: "column",
          }}
        >
          {/* Status bar */}
          <div
            style={{
              height: 44,
              background: COLORS.background,
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              paddingTop: 8,
            }}
          >
            <span
              style={{
                color: COLORS.white,
                fontSize: 12,
                fontWeight: 600,
                fontFamily: "Nunito, sans-serif",
              }}
            >
              theesim
            </span>
          </div>

          {/* App content */}
          <div
            style={{
              flex: 1,
              padding: 20,
              display: "flex",
              flexDirection: "column",
              alignItems: "center",
            }}
          >
            {/* Header */}
            <div
              style={{
                fontSize: 14,
                fontWeight: 600,
                color: "#333",
                marginBottom: 20,
                fontFamily: "Nunito, sans-serif",
                letterSpacing: 1,
              }}
            >
              ACTIVATE PLAN
            </div>

            {/* QR Code placeholder */}
            <div
              style={{
                width: 150,
                height: 150,
                background: "#f5f5f5",
                margin: "0 auto 20px",
                borderRadius: 8,
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                position: "relative",
              }}
            >
              {/* QR Code pattern */}
              <div
                style={{
                  width: 120,
                  height: 120,
                  display: "grid",
                  gridTemplateColumns: "repeat(7, 1fr)",
                  gridTemplateRows: "repeat(7, 1fr)",
                  gap: 2,
                }}
              >
                {Array.from({ length: 49 }).map((_, i) => (
                  <div
                    key={i}
                    style={{
                      background:
                        Math.random() > 0.4 ? "#333" : "transparent",
                      borderRadius: 1,
                    }}
                  />
                ))}
              </div>
            </div>

            {/* Plan details */}
            <div
              style={{
                textAlign: "center",
                marginBottom: 16,
              }}
            >
              <div
                style={{
                  fontSize: 16,
                  fontWeight: 600,
                  color: "#333",
                  fontFamily: "Nunito, sans-serif",
                  marginBottom: 4,
                }}
              >
                Japan 7-Day
              </div>
              <div
                style={{
                  fontSize: 12,
                  color: "#666",
                  fontFamily: "Nunito, sans-serif",
                }}
              >
                Unlimited Data
              </div>
            </div>

            {/* Activate button */}
            <div
              style={{
                background: COLORS.background,
                color: COLORS.white,
                padding: "12px 40px",
                borderRadius: 25,
                fontSize: 14,
                fontWeight: 600,
                fontFamily: "Nunito, sans-serif",
              }}
            >
              Activate
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
