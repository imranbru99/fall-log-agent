import { ImageResponse } from "next/og";

export const size = { width: 32, height: 32 };
export const contentType = "image/png";

export default function Icon() {
  return new ImageResponse(
    (
      <div
        style={{
          width: 32,
          height: 32,
          background: "#44403c",
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
        }}
      >
        <div
          style={{
            width: 12,
            height: 7,
            borderLeft: "3px solid #9cbf96",
            borderBottom: "3px solid #9cbf96",
            transform: "rotate(-45deg)",
            marginTop: -2,
          }}
        />
      </div>
    ),
    size,
  );
}
