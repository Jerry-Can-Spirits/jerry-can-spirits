import { createStorefrontApiClient } from '@shopify/storefront-api-client';
import { isGraphQLMutation, rejectTransientStatus, withRetry } from '@/lib/fetch-retry';
import { SHOPIFY_API_VERSION } from '@/lib/shopify-api-version';

// Lazy initialization of Shopify Storefront API client
// This prevents build-time errors when env vars aren't available
let client: ReturnType<typeof createStorefrontApiClient> | null = null;

function getClient() {
  if (!client) {
    const storeDomain = process.env.NEXT_PUBLIC_SHOPIFY_STORE_DOMAIN;
    const accessToken = process.env.NEXT_PUBLIC_SHOPIFY_STOREFRONT_ACCESS_TOKEN;

    if (!storeDomain || !accessToken) {
      throw new Error('Shopify credentials not configured. Please set NEXT_PUBLIC_SHOPIFY_STORE_DOMAIN and NEXT_PUBLIC_SHOPIFY_STOREFRONT_ACCESS_TOKEN');
    }

    client = createStorefrontApiClient({
      storeDomain,
      apiVersion: SHOPIFY_API_VERSION,
      publicAccessToken: accessToken,
      // Transient failures are retried here rather than with the client's own
      // `retries` option, which waits a flat second, ignores 502 and 504, and
      // would resend cart mutations. A mutation keeps its single attempt: a
      // resent addToCart after a lost response adds the line twice.
      customFetchApi: (url, init) => {
        const timedFetch = () => {
          const controller = new AbortController()
          const timer = setTimeout(() => controller.abort(), 8000)
          return fetch(url, { ...init, signal: controller.signal }).finally(() => clearTimeout(timer))
        }
        if (isGraphQLMutation(init?.body)) return timedFetch()
        return withRetry(() => timedFetch().then(rejectTransientStatus))
      },
    });
  }
  return client;
}

// TypeScript interfaces for Shopify data
export interface ShopifyImage {
  url: string;
  altText: string | null;
}

export interface ShopifyMoney {
  amount: string;
  currencyCode: string;
}

export interface ShopifyPriceRange {
  minVariantPrice: ShopifyMoney;
  // Optional: only some queries fetch it. productOffer() treats an absent max as
  // "single price" and emits a plain Offer.
  maxVariantPrice?: ShopifyMoney;
}

export interface ShopifyMetafield {
  namespace: string;
  key: string;
  value: string;
  type: string;
}

export interface ShopifyProductVariant {
  id: string;
  title: string;
  price: ShopifyMoney;
  compareAtPrice?: ShopifyMoney | null;
  availableForSale: boolean;
  quantityAvailable?: number;
  barcode?: string | null;
  sku?: string | null;
  image?: ShopifyImage | null;
  /** Subscription prices for this variant, one per selling plan. */
  sellingPlanAllocations?: ShopifySellingPlanAllocation[];
}

// Subscriptions (Shopify Subscriptions app, 8 Oct 2026). A product sold on
// subscription carries selling plan groups; each plan is one delivery interval.
export interface ShopifySellingPlan {
  id: string;
  name: string;
  options: { name: string; value: string }[];
}

export interface ShopifySellingPlanGroup {
  name: string;
  sellingPlans: ShopifySellingPlan[];
}

export interface ShopifySellingPlanAllocation {
  sellingPlan: { id: string };
  priceAdjustments: { price: ShopifyMoney }[];
}

export interface ShopifyProduct {
  id: string;
  title: string;
  handle: string;
  description: string;
  descriptionHtml?: string;
  priceRange: ShopifyPriceRange;
  images: ShopifyImage[];
  variants?: ShopifyProductVariant[];
  tags?: string[];
  productType?: string;
  // Deliberately not fetched. Shopify's vendor field carries the fulfilment
  // partner's name, nothing on the site reads it, and an unused value sitting
  // in every product payload is how a future component picks it up by accident.
  // Brand/manufacturer/seller in the JSON-LD are hardcoded to Jerry Can Spirits.
  availableForSale?: boolean;
  updatedAt?: string;
  metafields?: ShopifyMetafield[];
  seo?: { title: string; description: string };
  sellingPlanGroups?: ShopifySellingPlanGroup[];
}

export interface ShopifyCollection {
  title: string;
  products: ShopifyProduct[];
}

// GraphQL response types
interface ImageEdge {
  node: ShopifyImage;
}

interface ProductEdge {
  node: {
    id: string;
    title: string;
    handle: string;
    description: string;
    priceRange: ShopifyPriceRange;
    images: { edges: ImageEdge[] };
    variants?: { edges: VariantEdge[] };
    tags?: string[];
  };
}

interface VariantEdge {
  node: ShopifyProductVariant;
}

// Cart Types
export interface CartLine {
  id: string;
  quantity: number;
  merchandise: {
    id: string;
    title: string;
    product: {
      id: string;
      title: string;
      handle: string;
      productType?: string;
      tags?: string[];
    };
    image?: {
      url: string;
      altText: string | null;
    };
    price: ShopifyMoney;
    compareAtPrice?: ShopifyMoney;
  };
  attributes?: CartAttribute[];
  /** Set when the line is a subscription. */
  sellingPlanAllocation?: { sellingPlan: { id: string; name: string } } | null;
  /** What the line actually costs, after a subscription discount. */
  cost?: { totalAmount: ShopifyMoney };
}

export interface CartAttribute {
  key: string;
  value: string;
}

/** A cart mutation Shopify refused, carrying its message for the buyer. */
export class CartUserError extends Error {
  code: string | null;
  constructor(message: string, code: string | null) {
    super(message);
    this.name = 'CartUserError';
    this.code = code;
  }
}

export interface Cart {
  id: string;
  checkoutUrl: string;
  lines: CartLine[];
  cost: {
    totalAmount: ShopifyMoney;
    subtotalAmount: ShopifyMoney;
  };
  discountCodes?: Array<{
    code: string;
    applicable: boolean;
  }>;
  attributes?: CartAttribute[];
}

// GraphQL cart response types
interface CartLineEdge {
  node: {
    id: string;
    quantity: number;
    merchandise: {
      id: string;
      title: string;
      product: {
        id: string;
        title: string;
        handle: string;
        productType?: string;
        tags?: string[];
      };
      image?: {
        url: string;
        altText: string | null;
      };
      price: ShopifyMoney;
      compareAtPrice?: ShopifyMoney;
    };
  };
}

// Fetch all products. Carries productType, availability and the first few
// variants, the same shape as a collection fetch, so the homepage rows can
// tell a spirit from a glass and offer add-to-basket rather than "View".
// (Until 24 Sep 2026 it did not, and the homepage's spirits row was empty.)
export async function getProducts(): Promise<ShopifyProduct[]> {
  const query = `
    query GetProducts {
      products(first: 250) {
        edges {
          node {
            id
            title
            handle
            description
            tags
            productType
            availableForSale
            updatedAt
            priceRange {
              minVariantPrice {
                amount
                currencyCode
              }
            }
            images(first: 1) {
              edges {
                node {
                  url
                  altText
                }
              }
            }
            variants(first: 3) {
              edges {
                node {
                  id
                  title
                  availableForSale
                  price {
                    amount
                    currencyCode
                  }
                }
              }
            }
          }
        }
      }
    }
  `;

  try {
    const { data, errors } = await getClient().request(query);

    if (errors) {
      console.error('GraphQL Errors:', errors);
      throw new Error('Failed to fetch products');
    }

    return data.products.edges.map((edge: ProductEdge) => ({
      ...edge.node,
      images: edge.node.images.edges.map((img: ImageEdge) => img.node),
      variants: edge.node.variants?.edges.map((v: VariantEdge) => v.node) ?? [],
    }));
  } catch (error) {
    console.error('Error fetching products:', error);
    throw error;
  }
}

// Fetch products by collection (for drinks, hardware, clothing)
// SECURE: Uses GraphQL variables instead of string interpolation
export async function getProductsByCollection(collectionHandle: string): Promise<ShopifyProduct[]> {
  const query = `
    query GetProductsByCollection($handle: String!) {
      collection(handle: $handle) {
        title
        products(first: 250) {
          edges {
            node {
              id
              title
              handle
              description
              tags
              priceRange {
                minVariantPrice {
                  amount
                  currencyCode
                }
                maxVariantPrice {
                  amount
                  currencyCode
                }
              }
              images(first: 1) {
                edges {
                  node {
                    url
                    altText
                  }
                }
              }
              variants(first: 3) {
                edges {
                  node {
                    id
                    title
                    availableForSale
                    price {
                      amount
                      currencyCode
                    }
                    image {
                      url
                      altText
                    }
                  }
                }
              }
            }
          }
        }
      }
    }
  `;

  const variables = {
    handle: collectionHandle,
  };

  try {
    const { data, errors } = await getClient().request(query, { variables });

    if (errors) {
      console.error('GraphQL Errors:', errors);
      throw new Error('Failed to fetch collection');
    }

    if (!data.collection) {
      return [];
    }

    return data.collection.products.edges.map((edge: ProductEdge) => ({
      ...edge.node,
      images: edge.node.images.edges.map((img: ImageEdge) => img.node),
      variants: edge.node.variants?.edges.map((v: { node: ShopifyProductVariant }) => v.node) ?? [],
    }));
  } catch (error) {
    console.error('Error fetching collection:', error);
    throw error;
  }
}

// Fetch all collections (handle + title only — used for sitemap and nav)
export interface ShopifyCollectionSummary {
  handle: string
  title: string
}

export async function getAllCollections(): Promise<ShopifyCollectionSummary[]> {
  const query = `
    query GetCollections {
      collections(first: 50) {
        edges {
          node {
            handle
            title
          }
        }
      }
    }
  `
  try {
    const { data, errors } = await getClient().request(query)
    if (errors) throw new Error('Failed to fetch collections')
    return data.collections.edges.map(
      (e: { node: ShopifyCollectionSummary }) => e.node
    )
  } catch (error) {
    console.error('Error fetching collections:', error)
    return []
  }
}

// Fetch single product by handle
// SECURE: Uses GraphQL variables instead of string interpolation
// Product metafield identifiers, shared by the getProduct query below and the
// product-page consumer, so a field can never be requested in one place and read
// from another (the namespace-mismatch bug class). The Storefront API returns
// ONLY the exact namespace/key pairs listed here. `specifications/volume` and
// `specifications/pack_size` are not yet set in Shopify (probed 21 Jul 2026), so
// their consumers fall back until those metafields are created.
export const PRODUCT_METAFIELDS = [
  ['specifications', 'age_statement'],
  ['specifications', 'rum_type'],
  ['specifications', 'distillation_method'],
  ['specifications', 'abv'],
  ['specifications', 'origin'],
  ['specifications', 'region'],
  ['specifications', 'colour'],
  ['specifications', 'awards'],
  ['specifications', 'volume'],
  ['specifications', 'pack_size'],
  ['legal', 'duty_statement'],
  ['custom', 'pre_order_sold'],
] as const

export async function getProduct(handle: string): Promise<ShopifyProduct | null> {
  const query = `
    query GetProduct($handle: String!) {
      product(handle: $handle) {
        id
        title
        handle
        description
        descriptionHtml
        productType
        tags
        availableForSale
        seo {
          title
          description
        }
        priceRange {
          minVariantPrice {
            amount
            currencyCode
          }
          maxVariantPrice {
            amount
            currencyCode
          }
        }
        images(first: 12) {
          edges {
            node {
              url(transform: { maxWidth: 1600 })
              altText
            }
          }
        }
        variants(first: 100) {
          edges {
            node {
              id
              title
              price {
                amount
                currencyCode
              }
              compareAtPrice {
                amount
                currencyCode
              }
              availableForSale
              quantityAvailable
              barcode
              sku
              image {
                url
                altText
              }
              sellingPlanAllocations(first: 10) {
                nodes {
                  sellingPlan { id }
                  priceAdjustments { price { amount currencyCode } }
                }
              }
            }
          }
        }
        sellingPlanGroups(first: 3) {
          nodes {
            name
            sellingPlans(first: 10) {
              nodes {
                id
                name
                options { name value }
              }
            }
          }
        }
        metafields(identifiers: [${PRODUCT_METAFIELDS.map(([n, k]) => '{namespace: "' + n + '", key: "' + k + '"}').join(', ')}]) {
          namespace
          key
          value
          type
        }
      }
    }
  `;

  const variables = {
    handle,
  };

  try {
    const { data, errors } = await getClient().request(query, { variables });

    if (errors) {
      console.error('GraphQL Errors:', errors);
      throw new Error('Failed to fetch product');
    }

    if (!data.product) {
      return null;
    }

    return {
      ...data.product,
      images: data.product.images.edges.map((edge: ImageEdge) => edge.node),
      variants: data.product.variants.edges.map((edge: VariantEdge) => ({
        ...edge.node,
        sellingPlanAllocations: (edge.node as unknown as { sellingPlanAllocations?: { nodes: ShopifySellingPlanAllocation[] } }).sellingPlanAllocations?.nodes ?? [],
      })),
      sellingPlanGroups: (data.product.sellingPlanGroups?.nodes ?? []).map(
        (g: { name: string; sellingPlans: { nodes: ShopifySellingPlan[] } }) => ({ name: g.name, sellingPlans: g.sellingPlans.nodes }),
      ),
      metafields: data.product.metafields || [],
    };
  } catch (error) {
    console.error('Error fetching product:', error);
    throw error;
  }
}

// Fetch multiple products by handle in a single GraphQL call (used by CartUpsell)
/**
 * Build the aliased query that fetches several products by handle at once.
 *
 * Exported so the test can read it, because the shape is the whole point. The
 * previous version asked `products(query: "handle:a OR handle:b")`, which the
 * Storefront API does not honour. Measured against the live shop on 24 Sep
 * 2026: that filter returned the entire catalogue in store order, quoted or
 * not, so asking for two products handed back whichever two come first. The
 * rum's six-pack sits sixteenth, which is why it never appeared under "Ways
 * to buy" on any page but its own.
 */
export function productsByHandlesQuery(handles: string[]): string {
  const fields = `
    id
    title
    handle
    priceRange { minVariantPrice { amount currencyCode } }
    images(first: 1) { edges { node { url altText } } }
    variants(first: 10) {
      edges {
        node {
          id
          title
          price { amount currencyCode }
          availableForSale
          image { url altText }
        }
      }
    }
  `
  // JSON.stringify escapes each handle into a GraphQL string literal. Handles
  // are Shopify's own slugs, but this is still a query built from data.
  const aliases = handles
    .map((h, i) => `  p${i}: product(handle: ${JSON.stringify(h)}) {${fields}  }`)
    .join('\n')
  return `query GetProductsByHandles {\n${aliases}\n}`
}

export async function getProductsByHandles(handles: string[]): Promise<ShopifyProduct[]> {
  if (handles.length === 0) return []

  try {
    const { data, errors } = await getClient().request(productsByHandlesQuery(handles))
    if (errors) throw new Error('Failed to fetch products by handles')
    // One alias per handle, in the order asked for. A handle that does not
    // resolve comes back null and is dropped, rather than shifting the rest.
    const byAlias = data as Record<string, ProductEdge['node'] | null>
    return handles
      .map((_, i) => byAlias[`p${i}`])
      .filter((node): node is ProductEdge['node'] => Boolean(node))
      .map((node) => ({
        ...node,
        images: node.images.edges.map((img: ImageEdge) => img.node),
        variants: node.variants?.edges.map((v: VariantEdge) => v.node) ?? [],
        metafields: [],
      }))
  } catch (error) {
    console.error('Error fetching products by handles:', error)
    return []
  }
}

// ===== CART FUNCTIONS =====

const CART_FIELDS = `
  id
  checkoutUrl
  attributes {
    key
    value
  }
  lines(first: 50) {
    edges {
      node {
        id
        quantity
        attributes {
          key
          value
        }
        sellingPlanAllocation {
          sellingPlan {
            id
            name
          }
        }
        cost {
          totalAmount {
            amount
            currencyCode
          }
        }
        merchandise {
          ... on ProductVariant {
            id
            title
            product {
              id
              title
              handle
              productType
              tags
            }
            image {
              url
              altText
            }
            price {
              amount
              currencyCode
            }
            compareAtPrice {
              amount
              currencyCode
            }
          }
        }
      }
    }
  }
  cost {
    totalAmount {
      amount
      currencyCode
    }
    subtotalAmount {
      amount
      currencyCode
    }
  }
  discountCodes {
    code
    applicable
  }
`

// Create a new cart
export async function createCart(): Promise<Cart> {
  const query = `
    mutation {
      cartCreate {
        cart {
          ${CART_FIELDS}
        }
      }
    }
  `;

  try {
    const response = await getClient().request(query);

    const { data, errors } = response;

    if (errors && Object.keys(errors).length > 0) {
      console.error('GraphQL Errors:', JSON.stringify(errors, null, 2));
      throw new Error(`Shopify API Error: ${JSON.stringify(errors)}`);
    }

    if (!data?.cartCreate?.cart) {
      console.error('No cart created. Response:', data);
      throw new Error('Failed to create cart - no cart returned');
    }

    return {
      ...data.cartCreate.cart,
      lines: data.cartCreate.cart.lines.edges.map((edge: CartLineEdge) => edge.node),
    };
  } catch (error) {
    console.error('Error creating cart:', error);
    throw error;
  }
}

// Add item to cart
export async function addToCart(
  cartId: string,
  variantId: string,
  quantity: number = 1,
  attributes: CartAttribute[] = [],
  sellingPlanId?: string,
): Promise<Cart> {
  const query = `
    mutation AddToCart($cartId: ID!, $lines: [CartLineInput!]!) {
      cartLinesAdd(cartId: $cartId, lines: $lines) {
        cart {
          ${CART_FIELDS}
        }
        userErrors {
          code
          message
        }
      }
    }
  `;

  const variables = {
    cartId,
    lines: [
      {
        merchandiseId: variantId,
        quantity,
        ...(attributes.length > 0 ? { attributes } : {}),
        ...(sellingPlanId ? { sellingPlanId } : {}),
      },
    ],
  };

  try {
    const { data, errors } = await getClient().request(query, { variables });

    if (errors) {
      console.error('GraphQL Errors:', errors);
      throw new Error('Failed to add to cart');
    }

    // Shopify refuses a gift card line with bad recipient details here
    // (GIFT_CARD_RECIPIENT_INVALID, API 2026-01); pass its words through.
    const userErrors: Array<{ code: string | null; message: string }> = data?.cartLinesAdd?.userErrors ?? []
    if (userErrors.length > 0) {
      throw new CartUserError(userErrors[0].message, userErrors[0].code)
    }

    if (!data?.cartLinesAdd?.cart) {
      console.error('No cart data returned');
      throw new Error('No cart data returned from Shopify');
    }

    return {
      ...data.cartLinesAdd.cart,
      lines: data.cartLinesAdd.cart.lines.edges.map((edge: CartLineEdge) => edge.node),
    };
  } catch (error) {
    console.error('Error adding to cart:', error);
    throw error;
  }
}

// Add multiple items to cart in a single mutation
export async function addLinesToCart(
  cartId: string,
  lines: Array<{ variantId: string; quantity: number }>
): Promise<Cart> {
  const query = `
    mutation AddLinesToCart($cartId: ID!, $lines: [CartLineInput!]!) {
      cartLinesAdd(cartId: $cartId, lines: $lines) {
        cart {
          ${CART_FIELDS}
        }
      }
    }
  `

  const variables = {
    cartId,
    lines: lines.map(({ variantId, quantity }) => ({
      merchandiseId: variantId,
      quantity,
    })),
  }

  try {
    const { data, errors } = await getClient().request(query, { variables })

    if (errors) {
      console.error('GraphQL Errors:', errors)
      throw new Error('Failed to add lines to cart')
    }

    if (!data?.cartLinesAdd?.cart) {
      throw new Error('No cart data returned from Shopify')
    }

    return {
      ...data.cartLinesAdd.cart,
      lines: data.cartLinesAdd.cart.lines.edges.map((edge: CartLineEdge) => edge.node),
    }
  } catch (error) {
    console.error('Error adding lines to cart:', error)
    throw error
  }
}

// Update cart line quantity
export async function updateCartLine(cartId: string, lineId: string, quantity: number): Promise<Cart> {
  const query = `
    mutation UpdateCartLines($cartId: ID!, $lines: [CartLineUpdateInput!]!) {
      cartLinesUpdate(cartId: $cartId, lines: $lines) {
        cart {
          ${CART_FIELDS}
        }
      }
    }
  `;

  const variables = {
    cartId,
    lines: [
      {
        id: lineId,
        quantity,
      },
    ],
  };

  try {
    const { data, errors } = await getClient().request(query, { variables });

    if (errors) {
      console.error('GraphQL Errors:', errors);
      throw new Error('Failed to update cart');
    }

    if (!data?.cartLinesUpdate?.cart) {
      throw new Error('No cart data returned from Shopify');
    }

    return {
      ...data.cartLinesUpdate.cart,
      lines: data.cartLinesUpdate.cart.lines.edges.map((edge: CartLineEdge) => edge.node),
    };
  } catch (error) {
    console.error('Error updating cart:', error);
    throw error;
  }
}

// Remove item from cart
export async function removeFromCart(cartId: string, lineIds: string[]): Promise<Cart> {
  const query = `
    mutation RemoveFromCart($cartId: ID!, $lineIds: [ID!]!) {
      cartLinesRemove(cartId: $cartId, lineIds: $lineIds) {
        cart {
          ${CART_FIELDS}
        }
      }
    }
  `;

  const variables = {
    cartId,
    lineIds,
  };

  try {
    const { data, errors } = await getClient().request(query, { variables });

    if (errors) {
      console.error('GraphQL Errors:', errors);
      throw new Error('Failed to remove from cart');
    }

    if (!data?.cartLinesRemove?.cart) {
      throw new Error('No cart data returned from Shopify');
    }

    return {
      ...data.cartLinesRemove.cart,
      lines: data.cartLinesRemove.cart.lines.edges.map((edge: CartLineEdge) => edge.node),
    };
  } catch (error) {
    console.error('Error removing from cart:', error);
    throw error;
  }
}

// Apply discount code
export async function applyDiscount(cartId: string, discountCodes: string[]): Promise<Cart> {
  const query = `
    mutation ApplyDiscount($cartId: ID!, $discountCodes: [String!]!) {
      cartDiscountCodesUpdate(cartId: $cartId, discountCodes: $discountCodes) {
        cart {
          ${CART_FIELDS}
        }
      }
    }
  `;

  const variables = {
    cartId,
    discountCodes,
  };

  try {
    const { data, errors } = await getClient().request(query, { variables });

    if (errors) {
      console.error('GraphQL Errors:', errors);
      throw new Error('Failed to apply discount');
    }

    if (!data?.cartDiscountCodesUpdate?.cart) {
      throw new Error('No cart data returned from Shopify');
    }

    return {
      ...data.cartDiscountCodesUpdate.cart,
      lines: data.cartDiscountCodesUpdate.cart.lines.edges.map((edge: CartLineEdge) => edge.node),
    };
  } catch (error) {
    console.error('Error applying discount:', error);
    throw error;
  }
}

export type ProductCategory = 'spirits' | 'barware' | 'clothing' | null

// The coarse functional bucket used by the cart cross-sell (Stage 3.5): is this
// the spirit, or an accessory? Deliberately NOT the fine SEO collections — the
// complement rule only needs "spirit vs accessory". Tags win over productType.
// Shared so cart lines and pool items categorise identically.
export function resolveCategory(productType?: string, tags?: string[]): ProductCategory {
  const t = (tags ?? []).map((x) => x.toLowerCase())
  if (t.some((x) => x.includes('drink') || x.includes('spirit') || x.includes('rum'))) return 'spirits'
  if (t.some((x) => x.includes('barware') || x.includes('glass'))) return 'barware'
  if (t.some((x) => x.includes('clothing') || x.includes('apparel'))) return 'clothing'

  const pt = (productType ?? '').toLowerCase()
  if (pt.includes('spirit') || pt.includes('drink') || pt.includes('rum')) return 'spirits'
  if (pt.includes('barware') || pt.includes('glass')) return 'barware'
  // Gelato creates print-on-demand garments with productType "Print Material".
  if (pt.includes('clothing') || pt.includes('apparel') || pt.includes('print material')) return 'clothing'

  return null
}

// Determine primary collection category from tags or productType
export function detectProductCategory(product: ShopifyProduct): string | null {
  return resolveCategory(product.productType, product.tags)
}

// Get smart product recommendations based on current product
export async function getSmartRecommendations(
  currentProduct: ShopifyProduct,
  limit: number = 4
): Promise<ShopifyProduct[]> {
  const currentPrice = parseFloat(currentProduct.priceRange.minVariantPrice.amount)

  const primaryCollection = detectProductCategory(currentProduct)

  // Cross-sell rules: what to recommend if not enough in same collection
  const getCrossSellCollections = (collection: string | null): string[] => {
    switch (collection) {
      case 'spirits':
        return ['barware', 'clothing']
      case 'barware':
        return ['spirits', 'clothing']
      case 'clothing':
        return ['spirits', 'barware']
      default:
        return ['spirits', 'barware', 'clothing']
    }
  }

  const crossSellCollections = getCrossSellCollections(primaryCollection)

  // Fetch products from all relevant collections
  let allProducts: ShopifyProduct[] = []

  // Fetch primary collection first
  if (primaryCollection) {
    try {
      const primaryProducts = await getProductsByCollection(primaryCollection)
      allProducts = [...primaryProducts]
    } catch (error) {
      console.error(`Error fetching ${primaryCollection} collection:`, error)
    }
  }

  // If we don't have enough products, fetch from cross-sell collections
  if (allProducts.length < limit + 1) { // +1 to account for filtering out current product
    for (const collection of crossSellCollections) {
      try {
        const crossSellProducts = await getProductsByCollection(collection)
        allProducts = [...allProducts, ...crossSellProducts]
      } catch (error) {
        console.error(`Error fetching ${collection} collection:`, error)
      }

      // Stop fetching if we have enough
      if (allProducts.length >= limit * 2) break
    }
  }

  // Filter out current product and duplicates
  const uniqueProducts = Array.from(
    new Map(allProducts.map(p => [p.id, p])).values()
  ).filter(p => p.handle !== currentProduct.handle)

  // Score and sort products
  const scoredProducts = uniqueProducts.map(product => {
    let score = 0
    const productPrice = parseFloat(product.priceRange.minVariantPrice.amount)
    const productCollection = detectProductCategory(product)

    // Same collection gets priority
    if (productCollection === primaryCollection) {
      score += 100
    }

    // Cross-sell bonus (spirits + barware = great combo). Earlier code
    // compared against 'drinks', but detectProductCategory never returns
    // that value — it returns 'spirits' | 'barware' | 'clothing' | null —
    // so the bonus had been silently dead.
    if (
      (primaryCollection === 'spirits' && productCollection === 'barware') ||
      (primaryCollection === 'barware' && productCollection === 'spirits')
    ) {
      score += 50
    }

    // Available products get priority
    if ((product.variants ?? []).some(v => v.availableForSale)) {
      score += 30
    }

    // Price similarity bonus (within 50% range)
    const priceDiff = Math.abs(productPrice - currentPrice)
    const priceRatio = priceDiff / currentPrice
    if (priceRatio < 0.5) {
      score += 20 * (1 - priceRatio) // Closer price = higher score
    }

    return { product, score }
  })

  // Sort by score and take top results
  return scoredProducts
    .sort((a, b) => b.score - a.score)
    .slice(0, limit)
    .map(item => item.product)
}

// Get cart by ID
export async function getCart(cartId: string): Promise<Cart | null> {
  const query = `
    query GetCart($cartId: ID!) {
      cart(id: $cartId) {
        ${CART_FIELDS}
      }
    }
  `;

  const variables = {
    cartId,
  };

  try {
    const { data, errors } = await getClient().request(query, { variables });

    if (errors) {
      console.error('GraphQL Errors:', errors);
      throw new Error('Failed to get cart');
    }

    if (!data.cart) {
      return null;
    }

    return {
      ...data.cart,
      lines: data.cart.lines.edges.map((edge: CartLineEdge) => edge.node),
    };
  } catch (error) {
    console.error('Error getting cart:', error);
    throw error;
  }
}

// Update cart attributes (used for gift message, recipient, etc.)
export async function updateCartAttributes(
  cartId: string,
  attributes: CartAttribute[]
): Promise<Cart> {
  const query = `
    mutation UpdateCartAttributes($cartId: ID!, $attributes: [AttributeInput!]!) {
      cartAttributesUpdate(cartId: $cartId, attributes: $attributes) {
        cart {
          ${CART_FIELDS}
        }
      }
    }
  `;

  const variables = {
    cartId,
    attributes,
  };

  try {
    const { data, errors } = await getClient().request(query, { variables });

    if (errors) {
      console.error('GraphQL Errors:', errors);
      throw new Error('Failed to update cart attributes');
    }

    if (!data?.cartAttributesUpdate?.cart) {
      throw new Error('No cart data returned from Shopify');
    }

    return {
      ...data.cartAttributesUpdate.cart,
      lines: data.cartAttributesUpdate.cart.lines.edges.map((edge: CartLineEdge) => edge.node),
    };
  } catch (error) {
    console.error('Error updating cart attributes:', error);
    throw error;
  }
}

// Get cart-based product recommendations (for upsell in cart drawer)
export async function getCartRecommendations(
  cartHandles: string[],
  limit: number = 4
): Promise<ShopifyProduct[]> {
  // Fetch all products from all 3 collections in parallel
  const [drinks, barware, clothing] = await Promise.all([
    getProductsByCollection('spirits').catch(() => []),
    getProductsByCollection('barware').catch(() => []),
    getProductsByCollection('clothing').catch(() => []),
  ]);

  // Deduplicate and exclude items already in cart
  const allProducts = Array.from(
    new Map([...drinks, ...barware, ...clothing].map(p => [p.id, p])).values()
  ).filter(p => !cartHandles.includes(p.handle));

  // Determine which categories are already in cart
  const cartCategories = new Set<string>();
  for (const product of [...drinks, ...barware, ...clothing]) {
    if (cartHandles.includes(product.handle)) {
      const cat = detectProductCategory(product);
      if (cat) cartCategories.add(cat);
    }
  }

  // Score products
  const scored = allProducts.map(product => {
    let score = 0;
    const category = detectProductCategory(product);
    const price = parseFloat(product.priceRange.minVariantPrice.amount);

    // Cross-sell: category not already in cart
    if (category && !cartCategories.has(category)) {
      score += 100;
    }

    // Spirits <-> barware combo bonus
    if (
      (cartCategories.has('spirits') && category === 'barware') ||
      (cartCategories.has('barware') && category === 'spirits')
    ) {
      score += 50;
    }

    // Available for sale
    if (product.availableForSale) {
      score += 30;
    }

    // Impulse buy price brackets
    if (price < 20) {
      score += 20;
    } else if (price < 40) {
      score += 10;
    }

    return { product, score };
  });

  return scored
    .sort((a, b) => b.score - a.score)
    .slice(0, limit)
    .map(item => item.product);
}
