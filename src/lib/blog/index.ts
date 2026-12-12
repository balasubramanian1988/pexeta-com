// lib/blog/index.ts: register every pexeta.com blog post here.
import type { BlogPost } from "./types";
import { amazonUkVatOverseasSellers } from "./amazon-uk-vat-overseas-sellers";
import { amazonUsSalesTaxMarketplaceFacilitator } from "./amazon-us-sales-tax-marketplace-facilitator";

const ALL: BlogPost[] = [amazonUkVatOverseasSellers, amazonUsSalesTaxMarketplaceFacilitator];

export const POSTS: BlogPost[] = [...ALL].sort((a, b) => b.datePublished.localeCompare(a.datePublished));
export const POST_MAP: Record<string, BlogPost> = Object.fromEntries(ALL.map((p) => [p.slug, p]));
