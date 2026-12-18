import type { BlogPost } from "./types";

export const sponsoredProductsBiddingStrategies: BlogPost = {
  slug: "sponsored-products-bidding-strategies",
  title: "Amazon Sponsored Products Bidding: Fixed vs Dynamic Bids and Placement Adjustments",
  titleTag: "Amazon Sponsored Products Bidding Strategies: Fixed, Down Only, Up and Down",
  metaDescription:
    "How Amazon Sponsored Products bidding works: the three bidding strategies (dynamic down only, dynamic up and down, fixed), placement adjustments from 0% to 900%, how they stack, and how to work out a starting bid from your target ACoS.",
  excerpt:
    "Every Sponsored Products campaign runs on one of three bidding strategies, plus optional placement adjustments. Amazon can move dynamic bids by up to 100%, and placement adjustments go up to 900%. Here's how each works, how they stack and how to set a bid you can afford.",
  category: "Amazon Ads",
  author: "Pexeta Team",
  datePublished: "2026-12-18",
  dateModified: "2026-12-18",
  readMinutes: 7,
  keywords: [
    "amazon sponsored products bidding strategy",
    "dynamic bids up and down",
    "dynamic bids down only",
    "fixed bids amazon ppc",
    "amazon placement bid adjustment top of search",
    "amazon ppc bid calculation acos",
  ],
  verifyNote:
    "Day 5 of the 15-day plan. Amazon Ads guide 'dynamic bids - up and down' (advertising.amazon.com/library/guides/dynamic-bidding-sponsored-products): up to 100% up or down for all placements; $1.00 can rise to $2.00; use when objective is sales, want top-of-page, high performing, excess inventory/deal ASINs; review bids about every two weeks; limit changes while testing. Amazon Ads Support Center (advertising.amazon.in/help/GCU2BUWJH2W3A8Z7): down only lowers up to 100% for less likely conversions (less relevant query, poor placement); fixed uses exact bid, may get more impressions but fewer conversions; placement adjustments usable with fixed. Placement adjustments 0-900% (MarTech; Seller Labs); placements Top of Search, Rest of Search, Product Pages, Amazon Business (Seller Labs); rest of search adjustment launch (Amazon Ads what's new). Adjustment applied to base bid first, then dynamic (Seller Labs; m19). Down only is default on new SP campaigns (Seller Labs). Placement report under Measurement & Reporting (Seller Labs). Schedule bid rules work with all three strategies; Amazon example $1.00 bid, 10% ToS, +20% Mondays (advertising.amazon.in/help/GDLQ5D2BNFCAU3TW). Max-bid formula = price x conversion rate x target ACoS is arithmetic by us (CPC x clicks / sales = ACoS). Worked $ examples ours. Maximum possible bid with up-and-down 100% and 900% ToS on $1 = $1 x 10 x 2 = $20 computed from Amazon's stated rules; labelled as ceiling not typical. No predictions.",
  body: [
    { kind: "p", text: "In Sponsored Products you never just set a bid. You set a **base bid**, choose a **bidding strategy** that lets Amazon move that bid, and can add **placement adjustments** on top. Together they decide what you actually pay per click, and the gap between the base bid and the real bid can be large." },

    { kind: "quote", text: "**In short:** **Dynamic bids – down only** lets Amazon lower your bid on clicks less likely to convert. **Dynamic bids – up and down** lets Amazon raise or lower it by **up to 100%**. **Fixed bids** uses your exact bid. **Placement adjustments** of **0% to 900%** raise the bid for Top of Search, Rest of Search or Product Pages, and are applied before the dynamic strategy." },

    { kind: "h2", text: "The three bidding strategies" },
    { kind: "table", headers: ["Strategy", "What Amazon does", "Best for"], rows: [
      ["Dynamic bids – down only", "Lowers your bid, by up to 100%, when a click looks less likely to convert, for example on a less relevant search or a weak placement", "Protecting ACoS; most new campaigns, where it's the default"],
      ["Dynamic bids – up and down", "Raises or lowers your bid by up to 100% in real time, based on how likely the click is to convert. A $1.00 bid can go up to $2.00", "Proven, high-converting campaigns where sales matter more than cost; deal ASINs or excess stock"],
      ["Fixed bids", "Uses your exact bid for every auction", "Testing and launches; Amazon notes it can bring more impressions but fewer conversions for the spend"],
    ] },

    { kind: "h2", text: "Placement adjustments" },
    { kind: "p", text: "Your ad can show in different places, and you can bid more for some of them. Each placement takes an increase from **0% to 900%**; 0% means the base bid applies unchanged." },
    { kind: "ul", items: [
      "**Top of Search:** sponsored slots at the top of the first page of search results.",
      "**Rest of Search:** sponsored slots further down the first page and on later pages.",
      "**Product Pages:** ads on product detail pages and other non-search placements.",
      "**Amazon Business:** placements shown to business buyers, where relevant.",
    ] },
    { kind: "p", text: "Run the **Placement report** (Measurement & Reporting › Sponsored ads reports) before you change anything. It splits impressions, clicks, spend and sales by placement, so you can see where your ads actually convert." },

    { kind: "h2", text: "How they stack" },
    { kind: "p", text: "Amazon applies the placement adjustment to your base bid first, then the dynamic strategy on top of that. A worked example on a **$1.00** base bid:" },
    { kind: "table", headers: ["Setup", "Highest bid at Top of Search"], rows: [
      ["Fixed bids, no adjustment", "$1.00"],
      ["Fixed bids, Top of Search +50%", "$1.50"],
      ["Down only, Top of Search +50%", "$1.50 (Amazon may bid lower)"],
      ["Up and down, Top of Search +50%", "Up to $3.00 ($1.50 raised by up to 100%)"],
      ["Up and down, Top of Search +900%", "Up to $20.00 ($10.00 raised by up to 100%)"],
    ] },
    { kind: "p", text: "The last row is the ceiling under Amazon's rules, not a typical bid, but it shows why up-and-down with large placement adjustments needs a close eye on spend." },

    { kind: "h2", text: "Working out a starting bid" },
    { kind: "p", text: "Start from what a sale is worth to you. Your **ACoS** (advertising cost of sale) is ad spend divided by ad sales. If you know your price, your conversion rate and the ACoS you can afford, the highest cost per click you can pay is:" },
    { kind: "quote", text: "**Maximum bid = Price × Conversion rate × Target ACoS**\n\nExample: a $30 product that converts 10% of clicks, with a 25% target ACoS: $30 × 0.10 × 0.25 = **$0.75** a click." },
    { kind: "p", text: "Use that number as the bid you can afford **after** adjustments, not as the base bid. With up-and-down and a Top of Search adjustment, the real bid can be well above the base bid, so set the base bid lower." },

    { kind: "h2", text: "How we use them" },
    { kind: "ol", items: [
      "**Launch** new ASINs on fixed bids or down only, with no placement adjustments, so the data is clean.",
      "**After two to four weeks,** read the placement report. Add a Top of Search adjustment only where that placement converts better.",
      "**Move proven campaigns** to up and down when the goal is sales and ACoS has room.",
      "**Review bids about every two weeks,** as Amazon suggests, and change one thing at a time.",
      "**Use schedule bid rules** for known peak days or hours. They work with all three strategies.",
    ] },

    { kind: "h2", text: "Need help with your ads?" },
    { kind: "p", text: "We run Sponsored Products, Sponsored Brands and Sponsored Display for brands selling on Amazon in the US, UK and UAE. See our [Amazon US](/services/amazon-us) and [Amazon UK](/services/amazon-uk) services, or [book a call](/book)." },

    { kind: "faq", items: [
      { q: "What is the default bidding strategy in Sponsored Products?", a: "Dynamic bids – down only is the default on new Sponsored Products campaigns, so many accounts run on it without anyone choosing it." },
      { q: "How much can Amazon raise my bid with dynamic bids – up and down?", a: "By up to 100%, for all placements. A $1.00 bid can go up to $2.00, before counting any placement adjustment." },
      { q: "What is the maximum placement adjustment?", a: "900% for each placement. 0% means no increase." },
      { q: "Do placement adjustments work with fixed bids?", a: "Yes. With fixed bids Amazon doesn't change your bid for conversion likelihood, but placement adjustments still apply." },
      { q: "Which comes first, the placement adjustment or the dynamic bid?", a: "The placement adjustment is applied to the base bid first, and the dynamic strategy then adjusts that figure." },
    ] },

    { kind: "sources", items: [
      { title: "Amazon Ads: Guide to dynamic bidding – up and down with Sponsored Products", url: "https://advertising.amazon.com/library/guides/dynamic-bidding-sponsored-products", note: "Up to 100% for all placements; when to use it; review bids every two weeks", follow: true },
      { title: "Amazon Ads Support Center: Bidding strategies for Sponsored Products", url: "https://advertising.amazon.in/help/GCU2BUWJH2W3A8Z7", note: "Down only, up and down, fixed bids" },
      { title: "Amazon Ads Support Center: Bidding rules for Sponsored Products", url: "https://advertising.amazon.in/help/GDLQ5D2BNFCAU3TW", note: "Schedule bid rules work with all three strategies" },
      { title: "Amazon Ads: Bid adjustments for Rest of Search placements", url: "https://advertising.amazon.com/resources/whats-new/improve-campaign-performance", note: "Available for auto and manual campaigns and all bidding strategies" },
      { title: "MarTech: Amazon enables dynamic bidding and bid adjustments for Sponsored Products", url: "https://martech.org/?p=255348", note: "Placement adjustments from 0% to 900%" },
      { title: "Seller Labs: Placement bid adjustments, Top of Search vs Rest of Search", url: "https://www.sellerlabs.com/?p=18798", note: "Placements list; adjustment applied before dynamic bids; placement report" },
      { title: "Seller Labs: Choosing dynamic or fixed bids", url: "https://www.sellerlabs.com/knowledge-base/sponsored-products-bidding-strategies-choosing-dynamic-or-fixed-bids/", note: "Down only is the default on new campaigns" },
    ] },
  ],
};
