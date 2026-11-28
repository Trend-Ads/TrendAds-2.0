/**
 * Trend Ads Projects & Portfolio Architecture
 * Defines data structures for client case studies, technical deliverables, and quantified performance metrics.
 */

export type ProjectCategory =
  | "Web Engineering"
  | "Paid Ads & CRO"
  | "Mobile Systems"
  | "Brand Identity"
  | "Creative & Video";

export type ProjectCategorySlug = "all" | "web" | "ads" | "mobile" | "brand";

export interface ProjectImpactStat {
  label: string;
  value: string;
  detail: string;
}

export interface ProjectItem {
  id: string;
  slug: string;
  title: string;
  client: string;
  category: ProjectCategory;
  categorySlug: "web" | "ads" | "mobile" | "brand";
  industry: string;
  timeline: string;
  completedYear: string;
  tagline: string;
  metricBadge: string;
  metricLabel: string;
  sourceId?: string; // Links to SOURCE_REGISTRY in sourceRegistry.ts
  image: string;
  overview: string;
  challenge: string;
  solution: string;
  impactStats: ProjectImpactStat[];
  deliverables: string[];
  technologies: string[];
  featured?: boolean;
}
