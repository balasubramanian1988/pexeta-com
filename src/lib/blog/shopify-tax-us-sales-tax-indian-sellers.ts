import type { BlogPost } from "./types";

export const shopifyTaxUsSalesTaxIndianSellers: BlogPost = {
  slug: "shopify-tax-us-sales-tax-indian-sellers",
  title: "Shopify Tax for US Sales Tax: What Indian D2C Brands Selling to the US Need to Know",
  titleTag: "Shopify Tax for Indian Sellers Shipping to the US: Pricing from January 2027, Nexus and What Shopify Doesn't Do",
  metaDescription:
    "How Shopify Tax handles US sales tax for a brand selling from India: what it calculates, the 0.35% fee and the $100,000 threshold that becomes lifetime from January 1, 2027, economic nexus by state, and the registering and filing that stays with you.",
  excerpt:
    "Shopify Tax calculates US sales tax at checkout and flags where you may owe it, but it doesn't register you or file returns. Here's how it works for an Indian brand, and what changes in its pricing from January 1, 2027.",
  category: "Global Selling",
  author: "Pexeta Team",
  datePublished: "2026-12-31",
  dateModified: "2026-12-31",
  readMinutes: 6,
  keywords: [
    "shopify tax us sales tax",
    "shopify tax pricing 2027",
    "shopify tax 0.35% fee",
    "us sales tax for indian sellers shopify",
    "economic nexus shopify india",
    "shopify tax liability insights",
  ],
  verifyNote:
    "Shopify set, post 3 (31 Dec 2026). Shopify Help Center pricing page: fees discounted until 100,000 in global sales; stores created before 13 May 2026: threshold resets each calendar year through 31 Dec 2026, lifetime from 1 Jan 2027; stores on/after 13 May 2026: lifetime from start; all sales count (all countries, channels, POS, Shop, taxes, shipping); fee per order where Shopify Tax calculates tax in regions with collection active, incl. exempt-product orders; US 0.35% (Plus 0.25%); cap 0.99 per order; annual cap 5,000 per region only for pre-13 May 2026 stores; merchant pays. US tax liability insights page: nexus, physical nexus from business location, register then set up collection. Taxually (Oct 2026): CA $500k, TX $500k, NY >$500k and >100 sales, FL $100k, IL $100k (200-transaction test dropped 1 Jan 2026), WA >$100k; Shopify doesn't register or (for most stores) file; Shop channel collects/remits/files for US orders since 1 Jan 2025; economic nexus applies regardless of physical presence. TaxCloud: liability insights tracks Shopify sales only. Worked example our arithmetic: $40 order x 0.35% = $0.14; cap reached at about $283 ($0.99/0.0035). No predictions; no legal-opinion wording; no lakh/crore.",
  body: [
    { kind: "p", text: "This is the third post in our Shopify set, after [Amazon MCF and Buy with Prime](/blog/amazon-mcf-buy-with-prime-shopify-us) and [Shopify Markets](/blog/shopify-markets-from-india-us-uk-uae). Once you sell to US shoppers through your own store, sales tax becomes your job. Shopify Tax is the built-in tool for it, and its pricing changes on **January 1, 2027**." },
    { kind: "quote", text: "**In short:** Shopify Tax calculates US sales tax at checkout in the states where you switch collection on, and its liability insights flag states where your sales may have created **economic nexus**. It doesn't register you with states or, for most stores, file returns. Once a store passes **$100,000** in sales, Shopify charges **0.35%** of each order where it calculates tax (0.25% on Plus), capped at **$0.99** an order. From January 1, 2027, that $100,000 threshold counts **lifetime** sales for every store." },

    { kind: "h2", text: "What Shopify Tax does, and what it doesn't" },
    { kind: "table", headers: ["Task", "Who does it"], rows: [
      ["Work out where you may owe sales tax", "Shopify Tax's liability insights flag states, but deciding is your responsibility"],
      ["Register for a sales tax permit in a state", "You"],
      ["Charge the right rate at checkout", "Shopify Tax, in states where you've added your permit and switched collection on"],
      ["File returns and pay the tax to each state", "You, for most stores; Shopify's automated filing is closed to new enrollment and limited to US-based stores"],
      ["Orders through the Shop channel (Shop app, shop.com)", "Shopify collects, remits and files tax on US orders since January 1, 2025"],
    ] },

    { kind: "h2", text: "Nexus: when you have to collect" },
    { kind: "p", text: "In the US, you collect sales tax in a state once you have **nexus** there. A business location or stock in the state creates physical nexus. Selling past a state's threshold creates **economic nexus**, even with no US presence, which is how most Indian brands become liable." },
    { kind: "table", headers: ["State", "Economic nexus threshold"], rows: [
      ["California", "$500,000 in sales of tangible goods into the state"],
      ["Texas", "$500,000 in Texas revenue"],
      ["New York", "More than $500,000 in gross receipts and more than 100 sales"],
      ["Florida", "$100,000 in taxable remote sales"],
      ["Illinois", "$100,000 in gross receipts (the 200-transaction test ended January 1, 2026)"],
      ["Washington", "More than $100,000 in combined gross receipts"],
    ] },
    { kind: "p", text: "Several states, including California, Texas, New York and Washington, count marketplace sales toward the threshold, so Amazon.com sales can push you over even though Amazon collects the tax on them. Shopify's liability insights track only Shopify sales, so check marketplace sales separately. Our [Amazon US sales tax guide](/blog/amazon-us-sales-tax-marketplace-facilitator) covers the marketplace side. Holding stock in a US warehouse, such as an FBA or 3PL warehouse, can also create physical nexus in that state." },

    { kind: "h2", text: "What Shopify Tax costs" },
    { kind: "table", headers: ["", "Stores created before May 13, 2026", "Stores created on or after May 13, 2026"], rows: [
      ["Free until", "$100,000 in sales each calendar year, through December 31, 2026; lifetime sales from January 1, 2027", "$100,000 in lifetime sales"],
      ["Fee after that (US)", "0.35% per order (0.25% on Plus)", "0.35% per order (0.25% on Plus)"],
      ["Cap per order", "$0.99", "$0.99"],
      ["Annual cap", "$5,000 per region", "None"],
    ] },
    { kind: "p", text: "Two details matter for an Indian brand. First, the $100,000 counts **all** your store's sales, worldwide and on every channel, including tax and shipping, not just US sales. Second, the fee applies to each order where Shopify Tax calculates tax in a region where you collect it, even if no tax ends up being charged because the product is exempt. On our arithmetic, a $40 order costs $0.14, and the $0.99 cap is reached at an order of about $283." },
    { kind: "p", text: "Shopify says stores created before May 13, 2026 don't need to do anything for the January 2027 change. But a store that has already passed $100,000 in lifetime sales will start paying the fee from January 1, even if its 2027 sales are small." },

    { kind: "h2", text: "Setting it up" },
    { kind: "ol", items: [
      "**Check your nexus.** Open liability insights under Settings, Taxes and duties, United States, and add any states where marketplace sales or US stock may create nexus.",
      "**Register** for a sales tax permit in each state where you have nexus, before collecting.",
      "**Add the permit in Shopify** and set up collection for that state from the liability insights page.",
      "**Categorise your products**, so Shopify Tax applies the right rate and any exemptions.",
      "**File and pay** each state on its schedule. Shopify's reports show what was collected, but filing stays with you or your tax provider.",
    ] },

    { kind: "faq", items: [
      { q: "Does Shopify Tax file US sales tax returns for me?", a: "For most stores, no. Shopify Tax calculates and collects tax at checkout in states you've set up, but you register with each state and file and pay yourself. Shopify's automated filing is closed to new enrollment and limited to US-based stores." },
      { q: "How much does Shopify Tax cost?", a: "Nothing until your store reaches $100,000 in sales. After that, 0.35% of each US order where Shopify Tax calculates tax (0.25% on Shopify Plus), capped at $0.99 per order." },
      { q: "What changes in Shopify Tax pricing on January 1, 2027?", a: "For stores created before May 13, 2026, the $100,000 free threshold stops resetting each calendar year and counts lifetime sales instead. Stores created on or after May 13, 2026 already use lifetime sales." },
      { q: "Do Indian sellers have to collect US sales tax?", a: "Economic nexus rules apply to sellers with US customers whether or not they have a US presence. Once your sales into a state pass its threshold, you need to register and collect there." },
    ] },

    { kind: "sources", items: [
      { title: "Shopify Help Center: Shopify Tax pricing", url: "https://help.shopify.com/en/manual/taxes/shopify-tax/pricing", note: "Threshold, rates, per-order and annual caps, January 2027 change" },
      { title: "Shopify Help Center: US tax liability insights", url: "https://help.shopify.com/en/manual/taxes/us/us-tax-liability", note: "Physical and economic nexus; setting up collection" },
      { title: "Shopify Help Center: Shopify Tax", url: "https://help.shopify.com/en/manual/taxes/shopify-tax", note: "What Shopify Tax does" },
      { title: "Taxually: Does Shopify collect sales tax? (October 2026)", url: "https://www.taxually.com/blog/does-shopify-collect-sales-tax", note: "State thresholds; Shop channel; registering and filing" },
      { title: "TaxCloud: Shopify sales tax setup guide (2026)", url: "https://taxcloud.com/blog/the-ultimate-shopify-sales-tax-guide/", note: "Liability insights track Shopify sales only" },
    ] },
  ],
};
