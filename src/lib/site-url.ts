import { site } from "@/data/site";

/** Canonical site origin used by metadata, sitemap, and structured data. */
export function getSiteUrl() {
  return process.env.NEXT_PUBLIC_SITE_URL ?? "https://juancruzmora.dev";
}

export const siteDescriptionEs =
  "Portfolio de Juan Cruz Mora, Técnico Universitario en Sistemas de Información en San Juan, Argentina. Desarrollo, datos, automatización, infraestructura y soporte.";

export const siteDescriptionEn =
  "Portfolio of Juan Cruz Mora, University Technician in Information Systems based in San Juan, Argentina. Development, data, automation, infrastructure and support.";

export const defaultTitle = `${site.name} — ${site.role}`;
