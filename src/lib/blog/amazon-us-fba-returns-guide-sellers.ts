import type { BlogPost } from "./types";

export const amazonUsFbaReturnsGuideSellers: BlogPost = {
  slug: "amazon-us-fba-returns-guide-sellers",
  title: "Amazon US FBA Returns: What Each Return Costs and How to Manage It",
  titleTag: "Amazon US FBA Returns (2026): Return Windows, Returns Processing Fee, Refund Admin Fee and Reimbursements",
  metaDescription:
    "How customer returns work for FBA sellers on Amazon.com: return windows including the 2026 holiday extension, the high-return-rate processing fee and its thresholds, the refund administration fee, returnless resolutions, unsellable stock and reimbursement claims.",
  excerpt:
    "On Amazon.com, Amazon handles FBA returns, but you pay for them: a refund administration fee, sometimes a returns processing fee, and the cost of units that can't be resold. Here's how each works and what you can control.",
  category: "Amazon US",
  author: "Pexeta Team",
  datePublished: "2026-12-27",
  dateModified: "2026-12-27",
  readMinutes: 6,
  keywords: [
    "amazon fba returns",
    "amazon returns processing fee",
    "amazon high return rate fee thresholds",
    "amazon refund administration fee",
    "fba returnless resolutions",
    "amazon holiday return window 2026",
  ],
  verifyNote:
    "Day 14 of the 15-day plan (27 Dec 2026). Litcommerce (updated 21 Dec 2026): standard 30-day window, from receipt for FBA; holiday purchases 1 Nov-31 Dec 2026 returnable to 31 Jan 2027 (Apple 15 Jan); returns processing fee began 1 Jun 2024, applies to units above category threshold over shipment month + 2; apparel/shoes no threshold; <25 units shipped in a month exempt; thresholds Grocery 2.9, Toys 4.7, Beauty 5.5, Home & Kitchen 8.1, Backpacks/Handbags/Luggage 12.8 (not full list); rates non-apparel small standard $1.78 (<=2 oz), apparel $1.65 small standard <=4 oz; charged 7th-15th of third month after shipment; new rate cards from 15 Jan 2027 (apparel/shoes) and 1 Feb 2027 (others) - figures not given, so we only say new rate cards apply; refund admin fee lesser of $5 or 20% of referral fee; returnless resolutions up to $75 setting, exclusions, still count toward return rate, no HRR fee, no reimbursement; customer return claims 60-120 days after refund; removal within 30 days for defective/customer damaged. Seller forum (Amazon staff): fee applies only to physically returned units. Helium10/SupplyKick: New Selection waives first 20 returned units above threshold. Sellerboard: outbound FBA fee not refunded. Indian sellers angle; no service claims.",
  body: [
    { kind: "p", text: "With FBA on Amazon.com, Amazon receives and inspects customer returns for you, and customers get Amazon's standard return policy. That saves an Indian seller from handling US returns, but every return still costs money. This guide covers the fees, the timelines and what you can do to keep returns down. If you're still setting up, see [shipping FBA stock from India to the US](/blog/ship-fba-inventory-india-to-us) and [Amazon US FBA fees](/blog/amazon-us-fba-fees-2026-2027)." },
    { kind: "quote", text: "**In short:** most items can be returned within **30 days**; purchases from **1 November to 31 December 2026** can be returned until **31 January 2027**. On each refunded order Amazon keeps a **refund administration fee** (the lower of $5 or 20% of the referral fee), and the FBA fulfilment fee isn't refunded. If an ASIN's return rate is above its category threshold, a **returns processing fee** applies per returned unit above it. Claim reimbursement when a returned unit isn't received back or is damaged by Amazon." },

    { kind: "h2", text: "Return windows" },
    { kind: "ul", items: [
      "**Standard:** generally 30 days; for FBA orders it runs from when the customer received the item. Some categories have longer windows.",
      "**Holiday 2026:** items bought from 1 November to 31 December 2026 can be returned until 31 January 2027 (Apple products until 15 January 2027).",
      "Amazon decides whether an FBA return is eligible under its customer returns policy; you don't approve FBA returns yourself.",
    ] },

    { kind: "h2", text: "What a return costs you" },
    { kind: "table", headers: ["Cost", "How it works"], rows: [
      ["Refund administration fee", "On a refund, Amazon returns the referral fee to you but keeps the lower of $5 or 20% of it, per item"],
      ["FBA fulfilment fee", "Not refunded; the outbound fulfilment cost is lost"],
      ["Returns processing fee", "Per returned unit above the category's return-rate threshold (apparel and shoes: on every return)"],
      ["Unsellable units", "Damaged or defective returns can't be resold; removal or disposal fees apply if you take them back or dispose of them"],
    ] },

    { kind: "h2", text: "The returns processing fee" },
    { kind: "p", text: "Since **1 June 2024**, Amazon charges a returns processing fee on products with high return rates. It looks at units shipped in a month and their returns over that month and the next two, and charges for each physically returned unit **above the category threshold**." },
    { kind: "table", headers: ["Category (examples)", "Return-rate threshold"], rows: [
      ["Grocery and Gourmet", "2.9%"],
      ["Toys and Games", "4.7%"],
      ["Beauty", "5.5%"],
      ["Home and Kitchen", "8.1%"],
      ["Backpacks, Handbags and Luggage", "12.8%"],
    ] },
    { kind: "ul", items: [
      "**Exemption:** products shipping fewer than 25 units in a month are exempt for that month.",
      "**New products:** for products in the FBA New Selection programme, the fee is waived on the first 20 returned units above the threshold.",
      "**Rates** depend on size tier and weight; for example $1.78 for a small standard non-apparel unit of 2 oz or less, and $1.65 for small standard apparel up to 4 oz.",
      "**Timing:** the fee is generally charged between the 7th and 15th of the third month after shipment.",
      "**2027:** new rate cards apply to apparel and shoes shipped from 15 January 2027 and to other products shipped from 1 February 2027. Check the current card in Seller Central.",
    ] },
    { kind: "p", text: "Your return rates, thresholds and units above the threshold appear in the **Return Insights** dashboard on the FBA Returns page." },

    { kind: "h2", text: "Returnless resolutions" },
    { kind: "p", text: "In FBA settings you can let Amazon refund customers without taking the item back, up to a maximum item price you choose (up to $75) or for selected ASINs. Dangerous goods, recalled items, heavy or bulky items and products averaging over $75 are excluded. A returnless refund still counts towards the ASIN's return rate, but doesn't attract the returns processing fee, and you don't get reimbursed for the item. It can make sense for low-priced items where shipping a return back costs more than the item." },

    { kind: "h2", text: "Unsellable returns and reimbursements" },
    { kind: "ul", items: [
      "Amazon inspects returned units and decides whether they're sellable. You can set automatic removal or disposal for unsellable stock.",
      "Units marked defective or customer-damaged need a removal order within 30 days of arriving at the fulfilment centre.",
      "If a customer was refunded but the item wasn't returned, or it was damaged at Amazon, you can file a **customer return claim** between 60 and 120 days after the refund or replacement. Check the eligible-for-claim tab in the inventory reimbursement portal.",
    ] },

    { kind: "h2", text: "Keeping returns down" },
    { kind: "ul", items: [
      "Read return reasons per ASIN in Return Insights and fix the cause, not the symptom.",
      "\"Not as described\" returns usually point to the listing: size charts, dimensions, compatibility and images.",
      "Damage returns point to packaging. Test that your India-packed units survive inbound shipping and FBA handling.",
      "Watch ASINs close to their threshold, especially in low-threshold categories like grocery and toys.",
    ] },

    { kind: "faq", items: [
      { q: "Who pays for FBA returns on Amazon.com?", a: "Amazon processes the return, but the seller bears the costs: a refund administration fee on the refund, the non-refunded fulfilment fee, any returns processing fee on high-return ASINs, and the loss on unsellable units." },
      { q: "When does the Amazon returns processing fee apply?", a: "When an ASIN's return rate for units shipped in a month (measured over that month and the next two) exceeds its category threshold. It applies to each returned unit above the threshold. Apparel and shoes pay on every return. Products shipping fewer than 25 units in a month are exempt." },
      { q: "What is Amazon's holiday return window for 2026?", a: "Items bought between 1 November and 31 December 2026 can be returned until 31 January 2027, with Apple products until 15 January 2027." },
      { q: "How long do I have to claim reimbursement for an FBA return?", a: "Customer return claims can be filed between 60 and 120 days after the customer's refund or replacement." },
    ] },

    { kind: "sources", items: [
      { title: "LitCommerce: Amazon seller return policy in 2026 (updated 21 Dec 2026)", url: "https://litcommerce.com/blog/amazon-return-policy-change", note: "Windows, holiday extension, thresholds, rates, refund admin fee, returnless resolutions, claims" },
      { title: "Amazon Seller Forums: Returns processing fee details (Amazon staff)", url: "https://sellercentral.amazon.com/seller-forums/discussions/t/5d1c48aa-9cdc-4293-935c-5e38d4007c2a", note: "Fee per returned unit above threshold; under 25 units exempt; physically returned units only" },
      { title: "Amazon Seller Forums: Return Insights dashboard and returns processing fee", url: "https://sellercentral.amazon.com/seller-forums/discussions/t/4ba71c53-681d-49e8-ab4d-5a533b0072af", note: "Effective 1 June 2024; Return Insights on the FBA Returns page" },
      { title: "Helium 10: High return rate processing fee update", url: "https://www.helium10.com/es/blog/return-rate-processing-fee-update/", note: "Three-month window; New Selection waiver for first 20 units above threshold" },
      { title: "Sellerboard: What an Amazon return actually costs you (Aug 2026)", url: "https://sellerboard.com/blog/2026/08/25/what-an-amazon-return-actually-costs-you-return-processing-fee-refund-admin-and-the-unit-you-never-get-back", note: "Outbound fulfilment fee lost; refund administration fee" },
    ] },
  ],
};
