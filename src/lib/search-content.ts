export interface SearchResult {
  type: 'product' | 'page' | 'recipe' | 'equipment' | 'ingredient' | 'guide'
  title: string
  description?: string
  url: string
  image?: string
  category?: string
  keywords?: string
}

export const STATIC_SEARCH_PAGES: SearchResult[] = [
  // About
  { type: 'page', title: 'Our Story', description: 'Learn about Jerry Can Spirits journey from Royal Signals veterans to craft spirits founders', url: '/about/story/', category: 'About', keywords: 'expedition rum military army royal signals british founders history background' },
  { type: 'page', title: 'Team', description: 'Meet the Jerry Can Spirits team of British Armed Forces veterans', url: '/about/team/', category: 'About', keywords: 'staff people founders army military' },
  { type: 'page', title: 'Dan Freeman', description: 'Director & Founder - Royal Corps of Signals veteran with 12 years service', url: '/about/team/dan-freeman/', category: 'Team', keywords: 'director founder army veteran signals' },
  { type: 'page', title: 'Rhys Williams', description: 'Co-Founder - Royal Corps of Signals veteran with 5 years service', url: '/about/team/rhys-williams/', category: 'Team', keywords: 'co-founder army veteran signals' },
  { type: 'page', title: 'Ethos', description: 'Our values, craftsmanship and commitment to quality spirits', url: '/ethos/', category: 'About', keywords: 'values principles philosophy quality craft commitment' },
  { type: 'page', title: 'Sustainability', description: 'Recycling your bottle, and the tree and carbon removal every order funds through Ecologi', url: '/sustainability/', category: 'About', keywords: 'eco environment green recycling ecologi trees carbon' },
  { type: 'page', title: 'Friends & Partners', description: 'Our partners and friends in the spirits industry', url: '/friends/', category: 'About', keywords: 'partners stockists collaborators associates' },
  { type: 'page', title: 'Armed Forces Covenant', description: 'Our commitment to the Armed Forces Covenant and support for veterans and serving personnel', url: '/armed-forces-covenant/', category: 'About', keywords: 'military veterans army navy RAF ERS covenant pledge' },
  { type: 'page', title: 'Reviews', description: 'Customer reviews and testimonials for Expedition Spiced Rum', url: '/reviews/', category: 'About', keywords: 'testimonials ratings customer feedback opinions stars' },
  { type: 'page', title: 'Careers', description: 'Job opportunities and careers at Jerry Can Spirits', url: '/careers/', category: 'About', keywords: 'jobs work employment vacancy hiring join apply' },
  { type: 'page', title: 'Batch Tracker', description: 'Track your bottle provenance with our digital product passport', url: '/batch/', category: 'About', keywords: 'QR code batch number bottle tracking scan provenance digital passport' },
  { type: 'page', title: 'Where the 5% Goes', description: 'How Jerry Can Spirits supports Combat Stress through every bottle sold', url: '/giving/', category: 'About', keywords: 'charity donation combat stress military veterans armed forces 5 percent profit giving back support' },
  { type: 'page', title: 'The Expedition Log', description: 'Where every bottle has gone, by postcode district', url: '/expedition-log/', category: 'About', keywords: 'map where bottles went delivered postcode district batch expedition log record' },
  // Resources
  { type: 'page', title: 'Field Manual', description: 'Cocktail recipes, bar equipment guides and ingredient information', url: '/field-manual/', category: 'Resources', keywords: 'bartending mixing drinks guide how to spirits' },
  { type: 'page', title: 'Guides', description: 'Expert spirits guides and cocktail tutorials', url: '/guides/', category: 'Resources', keywords: 'tutorials how to education learn rum guide spirits knowledge' },
  { type: 'page', title: 'Cocktails', description: 'Master classic rum cocktails with our recipes', url: '/field-manual/cocktails/', category: 'Field Manual', keywords: 'recipes drinks mixing bartender mojito daiquiri punch' },
  { type: 'page', title: 'Equipment', description: 'Essential bar tools and glassware for home bartending', url: '/field-manual/equipment/', category: 'Field Manual', keywords: 'bar tools shaker jigger strainer glassware muddler' },
  { type: 'page', title: 'Ingredients', description: 'Premium spirits and cocktail components explained', url: '/field-manual/ingredients/', category: 'Field Manual', keywords: 'lime sugar mint bitters orange lemon rum' },
  // Shop
  { type: 'page', title: 'Shop', description: 'Browse our full range of spirits, barware and clothing', url: '/shop/', category: 'Shop', keywords: 'buy purchase order gift' },
  { type: 'page', title: 'Drinks', description: 'Veteran-owned British spirits collection', url: '/shop/spirits/', category: 'Shop', keywords: 'expedition spiced rum 40% ABV 700ml bottle buy purchase' },
  { type: 'page', title: 'Barware', description: 'Professional bar tools and glassware', url: '/shop/barware/', category: 'Shop', keywords: 'shaker tools glasses buy equipment purchase' },
  { type: 'page', title: 'Expedition Gear & Apparel', description: 'T-shirts and expedition gear with original Jerry Can Spirits designs', url: '/shop/clothing/', category: 'Shop', keywords: 'clothing apparel t-shirt tee shirt merch gear explorers inventory rum runner' },
  { type: 'page', title: 'Rum Gifts', description: 'Rum gifts for people who actually drink it. Small-batch British spiced rum, real ingredients.', url: '/shop/rum-gifts/', category: 'Shop', keywords: 'rum gift gifts uk set birthday present expedition spiced' },
  { type: 'page', title: 'Christmas Rum Gifts', description: 'Expedition Spiced Rum in its presentation box, or the gift pack with hiball, jigger and coaster.', url: '/shop/christmas-gifts/', category: 'Shop', keywords: 'christmas rum gift gifts xmas present boxed gift pack secret santa stocking' },
  { type: 'page', title: 'British Spiced Rum', description: 'Small-batch British spiced rum. Real spices, no artificial flavourings.', url: '/shop/spiced-rum/', category: 'Shop', keywords: 'british spiced rum small batch veteran craft 40% abv 700ml buy uk' },
  { type: 'page', title: 'Cocktail Making Kits', description: 'Cocktail making kits for home bars. Proper bar tools paired with small-batch British spiced rum.', url: '/shop/cocktail-making-kits/', category: 'Shop', keywords: 'cocktail making kit gift set shaker jigger bar tools home bar' },
  { type: 'page', title: 'Bar Accessories', description: 'Bar accessories for a proper home bar. Cocktail shakers, jiggers, and glassware. Built to last.', url: '/shop/bar-accessories/', category: 'Shop', keywords: 'bar accessories uk home bar tools shaker jigger glassware equipment' },
  { type: 'page', title: 'Rum Gifts for Him', description: 'Rum gifts for men who know what they like. Small-batch British spiced rum, real ingredients.', url: '/shop/gifts-for-him/', category: 'Shop', keywords: 'rum gifts for him men bar gift birthday christmas father dad husband boyfriend' },
  { type: 'page', title: 'Rum Gifts for Her', description: 'Rum gifts for women who take their drink seriously. Small-batch British spiced rum, real ingredients.', url: '/shop/gifts-for-her/', category: 'Shop', keywords: 'rum gifts for her women bar gift birthday christmas mother mum wife girlfriend' },
  { type: 'page', title: 'Rum Glasses', description: 'The right glass makes a difference. Rum glasses selected for Expedition Spiced Rum.', url: '/shop/rum-glasses/', category: 'Shop', keywords: 'rum glasses uk best glass for rum highball tumbler glassware' },
  { type: 'page', title: 'Hip Flasks', description: 'Stainless steel hip flasks. Built for the field, seals properly, no shortcuts.', url: '/shop/hip-flasks/', category: 'Shop', keywords: 'hip flask uk stainless steel hip flasks gift pocket flask spirits' },
  { type: 'page', title: 'Ice and Chilling', description: 'Spirit stones and chilling accessories. Keep your drink cold without diluting it.', url: '/shop/ice-chilling/', category: 'Shop', keywords: 'whisky stones spirit stones chilling accessories ice no dilution freezer' },
  { type: 'page', title: 'Cocktail Glasses', description: 'Cocktail glasses for the home bar. Highballs, tumblers and hurricane glasses.', url: '/shop/cocktail-glasses-glassware/', category: 'Shop', keywords: 'cocktail glasses uk highball tumbler hurricane home bar glassware' },
  { type: 'page', title: 'Cocktail Shakers', description: 'Stainless steel cocktail shakers. Seals properly, chills properly, built to last.', url: '/shop/cocktail-shakers/', category: 'Shop', keywords: 'cocktail shaker uk stainless steel shaker home bar cocktail kit' },
  { type: 'page', title: 'What’s In It: Expedition Spiced Rum', description: 'What goes into Expedition Spiced Rum. Our full ingredient breakdown.', url: '/ingredients/expedition-spiced-rum/', category: 'Product', keywords: 'expedition rum recipe spices vanilla cinnamon what is in ingredient list' },
  // Support & Contact
  { type: 'page', title: 'Contact', description: 'Get in touch with Jerry Can Spirits', url: '/contact/', category: 'Support', keywords: 'email phone message enquiry help support' },
  { type: 'page', title: 'General Enquiries', description: 'Send a general enquiry to Jerry Can Spirits', url: '/contact/enquiries/', category: 'Support', keywords: 'enquiry question ask contact message' },
  { type: 'page', title: 'Complaints', description: 'How to raise a complaint with Jerry Can Spirits', url: '/contact/complaints/', category: 'Support', keywords: 'complaint issue problem dispute' },
  { type: 'page', title: 'Media', description: 'Press enquiries, brand assets and media kit', url: '/contact/media/', category: 'Support', keywords: 'press journalist PR brand assets logo download' },
  { type: 'page', title: 'FAQ', description: 'Frequently asked questions about orders, shipping and our spirits', url: '/faq/', category: 'Support', keywords: 'questions answers help delivery refund returns order' },
  // Legal
  { type: 'page', title: 'Privacy Policy', description: 'How we protect and handle your personal data', url: '/privacy-policy/', category: 'Legal', keywords: 'GDPR data personal information protection' },
  { type: 'page', title: 'Terms of Service', description: 'Terms and conditions for using our website and services', url: '/terms-of-service/', category: 'Legal', keywords: 'terms conditions agreement legal' },
  { type: 'page', title: 'Community Guidelines', description: 'These guidelines cover what you share with us.', url: '/community-guidelines/', category: 'Legal', keywords: 'community guidelines social media rules posts comments moderation report' },
  { type: 'page', title: 'Cookie Policy', description: 'How we use cookies on our website', url: '/cookie-policy/', category: 'Legal', keywords: 'cookies tracking consent preferences' },
  { type: 'page', title: 'Shipping & Returns', description: 'Delivery information and returns policy', url: '/shipping-returns/', category: 'Legal', keywords: 'delivery postage refund exchange send' },
  { type: 'page', title: 'Security Policy', description: 'How we keep your information secure', url: '/security-policy/', category: 'Legal', keywords: 'security safe protection' },
  { type: 'page', title: 'Accessibility', description: 'Our commitment to website accessibility', url: '/accessibility/', category: 'Legal', keywords: 'disability screen reader WCAG accessible' },
  // Stockists
  { type: 'page', title: 'Find a Stockist', description: 'Find Jerry Can Spirits Expedition Spiced Rum near you', url: '/stockists/', category: 'Shop', keywords: 'stockist near me buy local pub bar shop find location postcode' },
  // Trade
  { type: 'page', title: 'Trade', description: 'Wholesale and trade enquiries for Expedition Spiced Rum', url: '/trade/', category: 'Trade', keywords: 'wholesale trade stockist account buy bulk bar pub restaurant' },
]

export function searchStaticPages(tokens: string[]): SearchResult[] {
  return STATIC_SEARCH_PAGES.filter(item => {
    const text = [item.title, item.description, item.category, item.keywords]
      .filter(Boolean)
      .join(' ')
      .toLowerCase()
    return tokens.every(token => text.includes(token))
  })
}

// How well a result's title answers the query: 0 is the thing itself.
function titleTier(title: string, query: string, tokens: string[]): number {
  const words = title.toLowerCase().trim().split(/[^a-z0-9]+/).filter(Boolean)
  const t = words.join(' ')
  if (t === query) return 0
  if (t.startsWith(`${query} `)) return 1
  if (` ${t} `.includes(` ${query} `)) return 2
  if (tokens.every((token) => t.includes(token))) return 3
  return 4
}

// Results arrive grouped by source: pages, products, cocktails, equipment,
// ingredients, guides. A result named for the query belongs above one that
// only mentions it, whichever group it came from. Within a tier the incoming
// order stands, so each source's own ranking is kept.
export function rankByTitle(results: SearchResult[], query: string): SearchResult[] {
  const tokens = query.toLowerCase().split(/[^a-z0-9]+/).filter(Boolean)
  const q = tokens.join(' ')
  return results
    .map((result, index) => ({ result, index, tier: titleTier(result.title, q, tokens) }))
    .sort((a, b) => a.tier - b.tier || a.index - b.index)
    .map(({ result }) => result)
}
