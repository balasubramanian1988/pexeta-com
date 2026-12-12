// lib/blog/types.ts: one source of truth for every pexeta.com blog post.
// Add a post: create lib/blog/<slug>.ts exporting a BlogPost, then register it in lib/blog/index.ts.

export type BlogBlock =
  | { kind: "p"; text: string }                           // paragraph (supports **bold** and [text](url))
  | { kind: "h2"; text: string }
  | { kind: "h3"; text: string }
  | { kind: "quote"; text: string }                       // callout / tip box
  | { kind: "ul"; items: string[] }
  | { kind: "ol"; items: string[] }
  | { kind: "table"; headers: string[]; rows: string[][] }
  | { kind: "faq"; items: { q: string; a: string }[] }    // FAQ block (also feeds FAQ schema)
  | { kind: "sources"; items: { title: string; url: string; note?: string; follow?: boolean }[] }; // highlighted, numbered source list

export type BlogPost = {
  slug: string;
  title: string;
  titleTag: string;
  metaDescription: string;
  excerpt: string;
  category: "Amazon US" | "Amazon UK" | "Amazon UAE & Noon" | "Global Selling" | "Amazon Ads";
  author: string;
  datePublished: string;    // YYYY-MM-DD
  dateModified: string;
  readMinutes: number;
  keywords: string[];
  body: BlogBlock[];
  verifyNote?: string;      // internal, never rendered
};
