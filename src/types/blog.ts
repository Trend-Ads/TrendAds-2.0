/**
 * Trend Ads Blog & Editorial Architecture
 * Models semantic HTML5 blocks (h2, h3, p with inline links, ul/li lists) for clean SEO, AEO, and GEO rendering.
 */

export type BlogCategory =
  | "AI Search & SEO"
  | "AI & Web Development"
  | "Hybrid Engine Optimisation";

export interface InlineTextSegment {
  text: string;
  href?: string;
  bold?: boolean;
}

export interface ListItemSegment {
  label?: string; // Bold lead-in label (e.g., "Google Ads:")
  text: string;
  href?: string;
}

export type BlogBlock =
  | {
      type: "heading";
      level: 2 | 3;
      id: string;
      text: string;
    }
  | {
      type: "paragraph";
      segments: InlineTextSegment[];
    }
  | {
      type: "list";
      items: ListItemSegment[];
    };

export interface BlogPost {
  id: string;
  slug: string;
  title: string;
  metaTitle: string;
  metaDescription: string;
  category: BlogCategory;
  tags: string[];
  publishedAt: string; // ISO YYYY-MM-DD
  readTime: string;
  author: {
    name: string;
    role: string;
  };
  coverImage: string;
  coverImageAlt: string;
  excerpt: string;
  blocks: BlogBlock[];
}
