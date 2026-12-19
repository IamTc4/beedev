import React from "react";
import { FONT_SANS } from "../theme";

type PhoneFrameProps = {
  children: React.ReactNode;
  width?: number;
  height?: number;
  transform?: string;
  opacity?: number;
};

export const PhoneFrame: React.FC<PhoneFrameProps> = ({
  children,
  width = 480,
  height = 840,
  transform,
  opacity = 1,
}) => {
  return (
    <div
      style={{
        width,
        height,
        borderRadius: 58,
        background: "#0F172A",
        padding: 14,
        boxShadow:
          "0 36px 80px rgba(20, 33, 87, 0.20), 0 8px 24px rgba(20, 33, 87, 0.10)",
        transform,
        opacity,
        position: "relative",
      }}
    >
      {/* Side power & volume accents */}
      <div
        style={{
          position: "absolute",
          right: -4,
          top: 210,
          width: 4,
          height: 82,
          borderRadius: 2,
          background: "#334155",
        }}
      />
      <div
        style={{
          position: "absolute",
          left: -4,
          top: 170,
          width: 4,
          height: 54,
          borderRadius: 2,
          background: "#334155",
        }}
      />

      {/* Screen */}
      <div
        style={{
          width: "100%",
          height: "100%",
          borderRadius: 46,
          background: "#FFFFFF",
          overflow: "hidden",
          display: "flex",
          flexDirection: "column",
          position: "relative",
        }}
      >
        {/* Status bar + Dynamic Island */}
        <div
          style={{
            height: 54,
            padding: "14px 28px 0",
            display: "flex",
            alignItems: "center",
            justifyContent: "space-between",
            position: "relative",
            flexShrink: 0,
          }}
        >
          <span
            style={{
              fontFamily: FONT_SANS,
              fontSize: 16,
              fontWeight: 700,
              color: "#0F172A",
            }}
          >
            9:41
          </span>

          {/* Dynamic Island */}
          <div
            style={{
              position: "absolute",
              left: "50%",
              top: 14,
              transform: "translateX(-50%)",
              width: 112,
              height: 28,
              borderRadius: 999,
              background: "#0F172A",
            }}
          />

          {/* Signal / Battery */}
          <div style={{ display: "flex", alignItems: "center", gap: 6 }}>
            <div style={{ display: "flex", alignItems: "flex-end", gap: 2 }}>
              <div style={{ width: 3, height: 5, borderRadius: 1, background: "#0F172A" }} />
              <div style={{ width: 3, height: 8, borderRadius: 1, background: "#0F172A" }} />
              <div style={{ width: 3, height: 11, borderRadius: 1, background: "#0F172A" }} />
              <div style={{ width: 3, height: 14, borderRadius: 1, background: "#0F172A" }} />
            </div>
            <div
              style={{
                width: 24,
                height: 12,
                borderRadius: 4,
                border: "1.5px solid #0F172A",
                padding: 1.5,
                display: "flex",
                alignItems: "center",
              }}
            >
              <div
                style={{
                  width: "100%",
                  height: "100%",
                  borderRadius: 1.5,
                  background: "#0F172A",
                }}
              />
            </div>
          </div>
        </div>

        {/* App content */}
        <div style={{ flex: 1, display: "flex", flexDirection: "column", overflow: "hidden" }}>
          {children}
        </div>

        {/* Home indicator */}
        <div
          style={{
            height: 22,
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            flexShrink: 0,
          }}
        >
          <div
            style={{
              width: 136,
              height: 5,
              borderRadius: 999,
              background: "#CBD5E1",
            }}
          />
        </div>
      </div>
    </div>
  );
};
