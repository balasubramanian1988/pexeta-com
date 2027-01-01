// lib/blog/index.ts: register every pexeta.com blog post here.
import type { BlogPost } from "./types";
import { amazonUkVatOverseasSellers } from "./amazon-uk-vat-overseas-sellers";
import { amazonUsSalesTaxMarketplaceFacilitator } from "./amazon-us-sales-tax-marketplace-facilitator";
import { amazonUsFbaFees20262027 } from "./amazon-us-fba-fees-2026-2027";
import { noonVsAmazonAe } from "./noon-vs-amazon-ae-uae-sellers";
import { startAmazonGlobalSellingFromIndia } from "./start-amazon-global-selling-from-india";
import { amazonUkSellingFees2026 } from "./amazon-uk-selling-fees-2026";
import { sponsoredProductsBiddingStrategies } from "./sponsored-products-bidding-strategies";
import { uaeVatAmazonAeNoonSellers } from "./uae-vat-amazon-ae-noon-sellers";
import { amazonBrandRegistryUsTrademark } from "./amazon-brand-registry-us-trademark";
import { indianExportBenefitsRodtepDakGharNiryatKendra } from "./indian-export-benefits-rodtep-dak-ghar-niryat-kendra";
import { ukcaVsCeMarkingAmazonUk } from "./ukca-vs-ce-marking-amazon-uk";
import { usProductComplianceCpscProp65Amazon } from "./us-product-compliance-cpsc-prop-65-amazon";
import { sponsoredBrandsVideoAmazonGuide } from "./sponsored-brands-video-amazon-guide";
import { shipFbaInventoryIndiaToUs } from "./ship-fba-inventory-india-to-us";
import { noonAdsGuideSellers } from "./noon-ads-guide-sellers";
import { amazonUsFbaReturnsGuideSellers } from "./amazon-us-fba-returns-guide-sellers";
import { amazonVineUsUkSellersGuide } from "./amazon-vine-us-uk-sellers-guide";
import { amazonMcfBuyWithPrimeShopifyUs } from "./amazon-mcf-buy-with-prime-shopify-us";
import { shopifyMarketsFromIndiaUsUkUae } from "./shopify-markets-from-india-us-uk-uae";
import { shopifyTaxUsSalesTaxIndianSellers } from "./shopify-tax-us-sales-tax-indian-sellers";
import { shopifyPlusVsAdvancedWhenToUpgrade } from "./shopify-plus-vs-advanced-when-to-upgrade";

const ALL: BlogPost[] = [amazonUkVatOverseasSellers, amazonUsSalesTaxMarketplaceFacilitator, amazonUsFbaFees20262027, noonVsAmazonAe, startAmazonGlobalSellingFromIndia, amazonUkSellingFees2026, sponsoredProductsBiddingStrategies, uaeVatAmazonAeNoonSellers, amazonBrandRegistryUsTrademark, indianExportBenefitsRodtepDakGharNiryatKendra, ukcaVsCeMarkingAmazonUk, usProductComplianceCpscProp65Amazon, sponsoredBrandsVideoAmazonGuide, shipFbaInventoryIndiaToUs, noonAdsGuideSellers, amazonUsFbaReturnsGuideSellers, amazonVineUsUkSellersGuide, amazonMcfBuyWithPrimeShopifyUs, shopifyMarketsFromIndiaUsUkUae, shopifyTaxUsSalesTaxIndianSellers, shopifyPlusVsAdvancedWhenToUpgrade];

export const POSTS: BlogPost[] = [...ALL].sort((a, b) => b.datePublished.localeCompare(a.datePublished));
export const POST_MAP: Record<string, BlogPost> = Object.fromEntries(ALL.map((p) => [p.slug, p]));
