/**
 * Trend Ads Projects & Portfolio Architecture
 * Defines data structures for live client websites, platforms, and digital products.
 */

export type ProjectCategory =
  | "E-Commerce & Retail"
  | "Business & Services"
  | "Web Apps & Platforms";

export type ProjectCategorySlug = "all" | "ecommerce" | "business" | "webapp";

export interface ProjectItem {
  id: string;
  slug: string;
  title: string;
  client: string;
  domain: string;
  liveUrl: string;
  category: ProjectCategory;
  categorySlug: Exclude<ProjectCategorySlug, "all">;
  industry: string;
  tagline: string;
  overview: string;
  deliverables: string[];
  technologies: string[];
  featured?: boolean;
}
