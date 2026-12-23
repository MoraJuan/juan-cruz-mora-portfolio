import { site } from "@/data/site";

/** Canonical site origin used by metadata, sitemap, and structured data. */
export function getSiteUrl() {
  return process.env.NEXT_PUBLIC_SITE_URL ?? "https://juancruzmora.dev";
}

export const siteDescriptionEs =
  "Portfolio de Juan Cruz Mora, Técnico Universitario en Sistemas de Información y desarrollador full stack en San Juan, Argentina.";

export const siteDescriptionEn =
  "Portfolio of Juan Cruz Mora, University Technician in Information Systems and full stack developer based in San Juan, Argentina.";

export const defaultTitle = `${site.name} — ${site.role}`;
