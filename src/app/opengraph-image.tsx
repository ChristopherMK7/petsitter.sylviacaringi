import { ImageResponse } from "next/og";
import { CONTACT } from "@/lib/contact";
import { SOCIAL_DESCRIPTION } from "@/lib/seo";

export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export default function OpengraphImage() {
  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          justifyContent: "center",
          padding: "80px 96px",
          background: "#faf6f0",
        }}
      >
        <div
          style={{
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            width: 64,
            height: 64,
            marginBottom: 36,
            borderRadius: 18,
            background: "#c05c3d",
          }}
        >
          <svg width="38" height="38" viewBox="0 0 32 32" fill="#faf6f0">
            <circle cx="11" cy="10" r="3" />
            <circle cx="21" cy="10" r="3" />
            <circle cx="6" cy="17" r="2.6" />
            <circle cx="26" cy="17" r="2.6" />
            <path d="M16 15.5c-5.2 0-9 3.7-9 8 0 3 2.4 4.3 4.9 4.3 2.1 0 3.1-1.6 4.1-1.6s2 1.6 4.1 1.6c2.5 0 4.9-1.3 4.9-4.3 0-4.3-3.8-8-9-8Z" />
          </svg>
        </div>
        <div
          style={{
            display: "flex",
            fontSize: 68,
            lineHeight: 1.05,
            fontWeight: 700,
            color: "#2c201c",
            letterSpacing: -1.5,
          }}
        >
          {CONTACT.name}
        </div>
        <div
          style={{
            display: "flex",
            marginTop: 20,
            fontSize: 32,
            lineHeight: 1.2,
            fontWeight: 600,
            color: "#c05c3d",
          }}
        >
          Pet Sitter &amp; Dog Walker · {CONTACT.region}
        </div>
        <div
          style={{
            display: "flex",
            marginTop: 26,
            maxWidth: 820,
            fontSize: 24,
            lineHeight: 1.4,
            fontWeight: 500,
            color: "#5c4a3e",
          }}
        >
          {SOCIAL_DESCRIPTION}
        </div>
      </div>
    ),
    { ...size },
  );
}
