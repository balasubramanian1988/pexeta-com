// lib/blog/index.ts: register every pexeta.com blog post here.
import type { BlogPost } from "./types";
import { amazonUkVatOverseasSellers } from "./amazon-uk-vat-overseas-sellers";
import { amazonUsSalesTaxMarketplaceFacilitator } from "./amazon-us-sales-tax-marketplace-facilitator";
import { amazonUsFbaFees20262027 } from "./amazon-us-fba-fees-2026-2027";
import { noonVsAmazonAe } from "./noon-vs-amazon-ae-uae-sellers";

const ALL: BlogPost[] = [amazonUkVatOverseasSellers, amazonUsSalesTaxMarketplaceFacilitator, amazonUsFbaFees20262027, noonVsAmazonAe];

export const POSTS: BlogPost[] = [...ALL].sort((a, b) => b.datePublished.localeCompare(a.datePublished));
export const POST_MAP: Record<string, BlogPost> = Object.fromEntries(ALL.map((p) => [p.slug, p]));
