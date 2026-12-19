import type { Metadata } from "next";
import type { CaseStudyMeta } from "./types";

const SITE_URL = "https://mosap-abdelghany.vercel.app";

export function buildCaseStudyMetadata(meta: CaseStudyMeta): Metadata {
  const url = `${SITE_URL}/projects/${meta.slug}`;
  const title = `${meta.name} — ${meta.tagline} | Mosap Abdel-Ghany`;
  return {
    title,
    description: meta.description,
    alternates: { canonical: url },
    openGraph: {
      title,
      description: meta.description,
      url,
      siteName: "Mosap Abdel-Ghany Portfolio",
      type: "article",
      images: [{ url: "/og-image.png", width: 1200, height: 630, alt: `${meta.name} — ${meta.tagline}` }],
    },
    twitter: {
      card: "summary_large_image",
      title,
      description: meta.description,
      images: ["/og-image.png"],
    },
  };
}
