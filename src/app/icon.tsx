import { ImageResponse } from "next/og";

export const size = { width: 64, height: 64 };
export const contentType = "image/png";

export default function Icon() {
  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          background: "#c05c3d",
          borderRadius: 16,
        }}
      >
        <svg width="40" height="40" viewBox="0 0 32 32" fill="#faf6f0">
          <circle cx="11" cy="10" r="3" />
          <circle cx="21" cy="10" r="3" />
          <circle cx="6" cy="17" r="2.6" />
          <circle cx="26" cy="17" r="2.6" />
          <path d="M16 15.5c-5.2 0-9 3.7-9 8 0 3 2.4 4.3 4.9 4.3 2.1 0 3.1-1.6 4.1-1.6s2 1.6 4.1 1.6c2.5 0 4.9-1.3 4.9-4.3 0-4.3-3.8-8-9-8Z" />
        </svg>
      </div>
    ),
    { ...size },
  );
}
