import type { Metadata, Viewport } from "next";
import { DM_Sans, Paytone_One } from "next/font/google";
import "./globals.css";
import { StructuredData } from "@/components/structured-data";
import { SmoothScroll } from "@/components/smooth-scroll";
import { ScrollProgress } from "@/components/scroll-progress";
import {
  SITE_DESCRIPTION,
  SITE_NAME,
  SITE_TITLE,
  SITE_URL,
  SOCIAL_DESCRIPTION,
  SOCIAL_IMAGE_ALT,
} from "@/lib/seo";

const paytoneOne = Paytone_One({
  variable: "--font-paytone-one",
  subsets: ["latin"],
  weight: "400",
});

const dmSans = DM_Sans({
  variable: "--font-dm-sans",
  subsets: ["latin"],
  weight: ["400", "500", "600", "700", "800"],
});

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  applicationName: SITE_NAME,
  title: {
    default: SITE_TITLE,
    template: `%s | ${SITE_TITLE}`,
  },
  description: SITE_DESCRIPTION,
  keywords: [
    "pet sitter",
    "dog walker",
    "cuidado domiciliar de pets",
    "pet sitting São Paulo",
    "passeador de cães",
    "Sylvia Caringi",
    "hospedagem domiciliar para pets",
    "cuidador de cães e gatos",
  ],
  authors: [{ name: SITE_NAME, url: SITE_URL }],
  creator: SITE_NAME,
  publisher: SITE_NAME,
  category: "Cuidado de animais de estimação",
  alternates: {
    canonical: SITE_URL,
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      noimageindex: false,
      "max-video-preview": -1,
      "max-image-preview": "large",
      "max-snippet": -1,
    },
  },
  openGraph: {
    type: "website",
    locale: "pt_BR",
    url: SITE_URL,
    siteName: SITE_NAME,
    title: SITE_TITLE,
    description: SOCIAL_DESCRIPTION,
    images: [
      {
        url: "/opengraph-image",
        width: 1200,
        height: 630,
        alt: SOCIAL_IMAGE_ALT,
        type: "image/png",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: SITE_TITLE,
    description: SOCIAL_DESCRIPTION,
    images: [{ url: "/opengraph-image", alt: SOCIAL_IMAGE_ALT }],
  },
};

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  themeColor: "#101f46",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="pt-BR"
      className={`${paytoneOne.variable} ${dmSans.variable} h-full antialiased`}
    >
      <body className="min-h-full flex flex-col bg-background text-foreground">
        {/*
          THESIS: Trust is built through visible routine, not promises —
          the page shows what a visit looks like (report, checklist, walk)
          instead of just claiming "cuidado".
          OWN-WORLD: deep ink-blue structure, electric blue actions and
          citric-yellow highlights, inherited from the approved base;
          photo-led editorial composition with Paytone One display and
          DM Sans body copy.
          STORY: a tutor in Grande São Paulo who travels/works long hours
          sees Sylvia's in-home care approach, understands the pet stays
          home instead of a hotel/creche, and messages her on WhatsApp.
          FIRST VIEWPORT: warm photo of Sylvia caring for pets, left-aligned
          headline + subline, WhatsApp
          primary CTA, Instagram secondary CTA.
          FORM: brief-pinned direction (user supplied palette + slogan +
          full section structure) — no concept-seed roll needed.
          FINISH: unreviewed and undocumented is unfinished; this build
          ends with the finish review, the verdict, and DESIGN.md.
        */}
        <StructuredData />
        <SmoothScroll />
        <ScrollProgress />
        <div className="relative z-10 flex min-h-full flex-1 flex-col">
          {children}
        </div>
      </body>
    </html>
  );
}
