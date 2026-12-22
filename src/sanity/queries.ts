import { categoryRank, parentFirstRank, INGREDIENT_CATEGORY_ORDER, EQUIPMENT_CATEGORY_ORDER } from '@/lib/category-order'

// GROQ queries for fetching data from Sanity

// Sitemap query - slug + last-modified for sitemap freshness
// FAQ answers: `answerRich` (portable text with inline links) replaces `answer`
// on the page and in the FAQPage schema when present; the internalLink
// reference is dereferenced here the way guide section links are.
const faqsProjection = `faqs[] {
    question,
    answer,
    answerRich[] {
      ...,
      markDefs[] {
        ...,
        _type == "internalLink" => {
          "docType": reference->_type,
          "slug": reference->slug.current
        }
      }
    }
  }`

export const cocktailsSitemapQuery = `*[_type == "cocktail" && defined(slug.current)] { slug, _updatedAt }`

// Optimized listing query - only fetches fields needed for preview cards
export const cocktailsListQuery = `*[_type == "cocktail"] | order(_createdAt desc) {
  _id,
  name,
  slug,
  description,
  difficulty,
  family,
  baseSpirit,
  tags,
  featured,
  "image": image.asset->url,
  "imageAlt": image.alt
}`

// Full query - fetches all fields for detail pages
export const cocktailsQuery = `*[_type == "cocktail"] | order(_createdAt desc) {
  _id,
  name,
  slug,
  description,
  difficulty,
  "glassware": glassware->{ _id, name, slug },
  garnish,
  garnishes[] {
    label,
    note,
    "ingredient": ingredient->{ _id, name, "slug": slug.current }
  },
  ingredients[] {
    name,
    amount,
    description,
    abvPercent,
    "ingredientRef": ingredientRef->{ _id, name, slug, abvPercent, legalCategory }
  },
  instructions,
  note,
  variants[] {
    name,
    description,
    difficulty,
    ingredients[] {
      name,
      amount,
      "ingredientRef": ingredientRef->{ _id, name, slug }
    },
    instructions,
    note
  },
  family,
  baseSpirit,
  tags,
  featured,
  "image": image.asset->url,
  "imageAlt": image.alt
}`

// Trade cocktail listing: lightweight projection for the trade resources
// listing grid. Only fields needed for thumbnails.
export const cocktailsByTradeSlugsQuery = `*[_type == "cocktail" && slug.current in $slugs] {
  _id,
  name,
  "slug": slug.current,
  description,
  difficulty,
  family,
  "image": image.asset->url,
  "imageAlt": image.alt
}`

export const cocktailBySlugQuery = `*[_type == "cocktail" && slug.current == $slug][0] {
  _id,
  _createdAt,
  name,
  slug,
  description,
  recipeSource,
  sources[]{title, publisher, url, accessed, note},
  houseVariation,
  sourceCheckedAt,
  recipeCuisine,
  metaTitle,
  metaDescription,
  keywords,
  longDescription,
  difficulty,
  "glassware": glassware->{ _id, name, slug },
  garnish,
  garnishes[] {
    label,
    note,
    "ingredient": ingredient->{ _id, name, "slug": slug.current }
  },
  ingredients[] {
    name,
    amount,
    description,
    abvPercent,
    "ingredientRef": ingredientRef->{ _id, name, slug, abvPercent, legalCategory }
  },
  instructions,
  note,
  variants[] {
    name,
    description,
    difficulty,
    ingredients[] {
      name,
      amount,
      "ingredientRef": ingredientRef->{ _id, name, slug }
    },
    instructions,
    note
  },
  family,
  baseSpirit,
  servings,
  prepTime,
  totalTime,
  author,
  updatedAt,
  ${faqsProjection},
  tags,
  featured,
  "image": image.asset->url,
  "imageAlt": image.alt,
  "imageCredit": image.credit,
  videoUrl,
  videoUploadDate,
  flavorProfile,
  "featuredSpirit": featuredSpirit->{ _id, name, slug, description, "image": image.asset->url, "imageAlt": image.alt },
  relatedGuides[defined(guide->._id)] {
    "guide": guide->{ _id, title, slug },
    sectionAnchor,
    linkText
  },
  "relatedCocktails": relatedCocktails[]->{ _id, name, slug, description, difficulty, "image": image.asset->url, "imageAlt": image.alt }
}`

// Sitemap query - slug + last-modified for sitemap freshness
export const ingredientsSitemapQuery = `*[_type == "ingredient" && defined(slug.current)] { slug, _updatedAt }`

// Optimized listing query - only fetches fields needed for preview cards
export const ingredientsListQuery = `*[_type == "ingredient"] | order(${categoryRank(INGREDIENT_CATEGORY_ORDER)} asc, ${parentFirstRank()} asc, name asc) {
  _id,
  _updatedAt,
  name,
  slug,
  category,
  description,
  "image": image.asset->url,
  "imageAlt": image.alt,
  featured
}`

// Full query - fetches all fields for listing pages with more detail
export const ingredientsQuery = `*[_type == "ingredient"] | order(${categoryRank(INGREDIENT_CATEGORY_ORDER)} asc, ${parentFirstRank()} asc, name asc) {
  _id,
  name,
  slug,
  category,
  description,
  usage,
  topTips,
  storage,
  image,
  featured
}`

export const ingredientBySlugQuery = `*[_type == "ingredient" && slug.current == $slug][0] {
  // Styles of this ingredient: the reverse of the typed parent reference.
  // Sub-selected here so a parent page costs one query rather than two, and
  // so an ingredient with no styles costs nothing at all.
  "subTypes": *[_type == "ingredient" && parent._ref == ^._id] | order(coalesce(displayOrder, 9999) asc, name asc) { _id, name, slug },
  _id,
  _createdAt,
  name,
  slug,
  category,
  description,
  metaTitle,
  metaDescription,
  longDescription,
  usage,
  topTips,
  storage,
  image,
  featured,
  flavorProfile,
  abv,
  origin,
  productionMethod,
  substitutions,
  seasonality,
  shelfLife,
  abvPercent,
  abvNote,
  legalCategory,
  legalNote,
  allergens,
  allergensReviewed,
  allergenNote,
  keepsFor,
  prep,
  "substitutes": substitutes[defined(ingredient->slug.current)] { note, "ingredient": ingredient->{ _id, name, slug } },
  videoUrl,
  history,
  professionalTip,
  ${faqsProjection},
  sources[]{title, publisher, url, accessed, note},
  author,
  updatedAt,
  "relatedGuides": relatedGuides[defined(guide->._id)] {
    "guide": guide->{ _id, title, slug },
    sectionAnchor,
    linkText
  },
  // Manual picks first, then every cocktail whose recipe references this
  // ingredient — derived so new cocktails appear on ingredient pages
  // automatically. array::unique dedupes the overlap.
  "relatedCocktails": array::unique([
    ...coalesce(relatedCocktails[]->{ _id, name, slug }, []),
    ...*[_type == "cocktail" && references(^._id)] | order(name asc) { _id, name, slug }
  ]),
  "relatedIngredients": relatedIngredients[]->{ _id, name, slug }
}`

// Sitemap query - slug + last-modified for sitemap freshness
export const equipmentSitemapQuery = `*[_type == "equipment" && defined(slug.current)] { slug, _updatedAt }`

// Optimized listing query - only fetches fields needed for preview cards
export const equipmentListQuery = `*[_type == "equipment"] | order(${categoryRank(EQUIPMENT_CATEGORY_ORDER)} asc, name asc) {
  _id,
  name,
  slug,
  category,
  description,
  essential,
  "image": image.asset->url,
  "imageAlt": image.alt,
  featured
}`

// Full query - fetches all fields for listing pages with more detail
export const equipmentQuery = `*[_type == "equipment"] | order(${categoryRank(EQUIPMENT_CATEGORY_ORDER)} asc, name asc) {
  _id,
  name,
  slug,
  category,
  description,
  usage,
  essential,
  specifications {
    material,
    capacity,
    details
  },
  tips,
  image,
  featured
}`

export const equipmentBySlugQuery = `*[_type == "equipment" && slug.current == $slug][0] {
  _id,
  _createdAt,
  name,
  slug,
  category,
  glassType,
  description,
  metaTitle,
  metaDescription,
  longDescription,
  usage,
  essential,
  specifications {
    material,
    capacity,
    details
  },
  tips,
  image,
  featured,
  whatToLookFor,
  commonMistakes,
  careInstructions,
  lifespan,
  budgetAlternative,
  premiumOption,
  ownProduct,
  history,
  professionalTip,
  ${faqsProjection},
  sources[]{title, publisher, url, accessed, note},
  author,
  updatedAt,
  videoUrl,
  videoUploadDate,
  "relatedGuides": relatedGuides[defined(guide->._id)] {
    "guide": guide->{ _id, title, slug },
    sectionAnchor,
    linkText
  },
  // Manual picks first, then every cocktail that references this equipment
  // (e.g. via its glassware reference) — derived so new cocktails appear on
  // glass pages automatically. array::unique dedupes the overlap.
  "relatedCocktails": array::unique([
    ...coalesce(relatedCocktails[]->{ _id, name, slug }, []),
    ...*[_type == "cocktail" && references(^._id)] | order(name asc) { _id, name, slug }
  ]),
  "relatedEquipment": relatedEquipment[]->{ _id, name, slug },
  "relatedIngredients": relatedIngredients[]->{ _id, name, slug }
}`

// Product query - matches by slug or shopifyHandle for flexible matching
export const productByHandleQuery = `*[_type == "product" && (slug.current == $slug || shopifyHandle == $handle)][0] {
  _id,
  name,
  slug,
  shopifyHandle,
  tastingNotes {
    aroma,
    palate,
    finish
  },
  process,
  flavorProfile {
    primary,
    strength
  },
  servingSuggestions,
  pairsWith,
  professionalTip,
  history,
  "image": image.asset->url,
  "imageAlt": image.alt,
  featured,
  videoUrl,
  "relatedCocktails": relatedCocktails[]->{ _id, name, slug },
  completeTheServe,
  whatsIncluded[] {
    item,
    description,
    quantity
  },
  dietary {
    vegan,
    vegetarian,
    glutenFree,
    allergens,
    additionalInfo
  },
  faqs[] {
    question,
    answer
  }
}`

// Sitemap query - slug + last-modified for sitemap freshness
export const guidesSitemapQuery = `*[_type == "guide" && defined(slug.current)] { slug, _updatedAt }`

// Optimized listing query - only fetches fields needed for preview cards
export const guidesListQuery = `*[_type == "guide"] | order(publishedAt desc, _createdAt desc) {
  _id,
  title,
  slug,
  excerpt,
  category,
  featured,
  isPillar,
  publishedAt,
  "heroImage": heroImage.asset->url,
  "heroImageAlt": heroImage.alt
}`

// Full query for guide detail pages
export const guideBySlugQuery = `*[_type == "guide" && slug.current == $slug][0] {
  _id,
  _createdAt,
  title,
  slug,
  excerpt,
  metaTitle,
  metaDescription,
  keywords,
  category,
  featured,
  isPillar,
  author,
  publishedAt,
  updatedAt,
  introduction,
  sections[] {
    heading,
    "image": image{ alt, credit, "url": asset->url, "dimensions": asset->metadata.dimensions{ width, height } },
    content,
    contentRich[] {
      ...,
      markDefs[] {
        ...,
        _type == "internalLink" => {
          "docType": reference->_type,
          "slug": reference->slug.current
        }
      }
    },
    subsections[] {
      subheading,
      content,
      contentRich[] {
        ...,
        markDefs[] {
          ...,
          _type == "internalLink" => {
            "docType": reference->_type,
            "slug": reference->slug.current
          }
        }
      }
    }
  },
  ${faqsProjection},
  comparisonTables[] {
    caption,
    headers,
    rows[] {
      cells
    }
  },
  // Partner values (former-partner, current-partner) are excluded at the
  // query layer, not the render layer: the data never reaches the template,
  // so a future refactor cannot expose a commercial relationship publicly.
  "featuredDistilleries": featuredDistilleries[!defined(relationship) || relationship == "editorial"] {
    name,
    location,
    description,
    website,
    speciality
  },
  sources[]{title, publisher, url, accessed, note},
  "relatedGuides": relatedGuides[]->{ _id, title, slug, excerpt, category },
  "relatedCocktails": relatedCocktails[]->{ _id, name, slug },
  relatedProducts[] {
    shopifyHandle,
    contextNote
  },
  "heroImage": heroImage.asset->url,
  "heroImageAlt": heroImage.alt,
  "heroImageCredit": heroImage.credit,
  callToAction {
    text,
    url
  },
  estimatedWordCount
}`

// Featured cocktails for batch pages (4 spiced rum cocktails, preferring featured)
export const featuredCocktailsQuery = `*[_type == "cocktail" && baseSpirit == "Spiced Rum"] | order(featured desc, _createdAt desc)[0...4] {
  _id,
  name,
  slug,
  description,
  difficulty,
  "image": image.asset->url,
  "imageAlt": image.alt
}`

// The three serves the homepage shows, chosen by hand (Dan, 24 Sep 2026):
// the rum's own serves, not the newest or the featured. Order is kept by the
// component, not the query.
export const HOMEPAGE_SERVE_SLUGS = [
  'explorers-gold-rum-and-honey',
  'storm-and-spice',
  'the-old-standard-rum-old-fashioned',
]
export const homepageServesQuery = `*[_type == "cocktail" && slug.current in $slugs] {
  name,
  slug,
  description,
  "image": image.asset->url,
  "imageAlt": image.alt
}`

// Curated review quotes for one product page. Editor order first, then
// newest; lib/product-reviews.ts validates the shape before render.
export const productReviewsQuery = `*[_type == "review" && $handle in products] | order(order asc, _createdAt desc) {
  _id,
  _createdAt,
  quote,
  author,
  rating,
  date,
  source,
  sourceUrl,
  order
}`

// Count queries for Field Manual stats
export const fieldManualHubQuery = `{
  "dispatches": count(*[_type == "dispatch" && publishedAt <= now()]),
  "cocktails": count(*[_type == "cocktail"]),
  "ingredients": count(*[_type == "ingredient"]),
  "equipment": count(*[_type == "equipment"]),
  "cocktailImage": *[_type == "cocktail" && slug.current == "the-old-standard-rum-old-fashioned"][0].image.asset->url,
  "equipmentImage": *[_type == "equipment" && slug.current == "boston-shaker"][0].image.asset->url
}`

// Adjacent guides query for prev/next navigation
export const adjacentGuidesQuery = `{
  "prev": *[_type == "guide" && (
    publishedAt < $currentDate ||
    (publishedAt == $currentDate && _createdAt < $currentCreatedAt)
  )] | order(publishedAt desc, _createdAt desc)[0] {
    _id,
    title,
    slug,
    category
  },
  "next": *[_type == "guide" && (
    publishedAt > $currentDate ||
    (publishedAt == $currentDate && _createdAt > $currentCreatedAt)
  )] | order(publishedAt asc, _createdAt asc)[0] {
    _id,
    title,
    slug,
    category
  }
}`

// "What's in my bar" tool: compact cocktail -> ingredient-id index.
export const barIndexQuery = `*[_type == "cocktail" && defined(slug.current)]{
  "slug": slug.current,
  name,
  baseSpirit,
  "ingredientIds": ingredients[defined(ingredientRef)].ingredientRef._ref
}`

// "What's in my bar" tool: shelvable ingredients (garnishes excluded).
export const barIngredientsQuery = `*[_type == "ingredient" && defined(slug.current) && category != "garnishes"]{
  "id": _id,
  name,
  "slug": slug.current,
  category,
  "parentSlug": parent->slug.current
}`
// Dispatches: the founders' journal. An entry dated in the future is held
// back everywhere until its publishedAt passes.
export const dispatchesListQuery = `*[_type == "dispatch" && defined(slug.current) && publishedAt <= now()] | order(publishedAt desc) {
  _id,
  title,
  slug,
  period,
  excerpt,
  author,
  publishedAt,
  "heroImage": heroImage.asset->url,
  "heroImageAlt": heroImage.alt
}`

export const dispatchesSitemapQuery = `*[_type == "dispatch" && defined(slug.current) && publishedAt <= now()] { slug, _updatedAt }`

export const dispatchBySlugQuery = `*[_type == "dispatch" && slug.current == $slug && publishedAt <= now()][0] {
  _id,
  title,
  slug,
  period,
  excerpt,
  author,
  publishedAt,
  updatedAt,
  metaTitle,
  metaDescription,
  "heroImage": heroImage.asset->url,
  "heroImageAlt": heroImage.alt,
  "heroImageCredit": heroImage.credit,
  body[] {
    ...,
    _type == "image" => {
      _type,
      _key,
      alt,
      caption,
      credit,
      "url": asset->url,
      "width": asset->metadata.dimensions.width,
      "height": asset->metadata.dimensions.height
    }
  },
  "older": *[_type == "dispatch" && defined(slug.current) && publishedAt < ^.publishedAt] | order(publishedAt desc)[0] { title, slug },
  "newer": *[_type == "dispatch" && defined(slug.current) && publishedAt > ^.publishedAt && publishedAt <= now()] | order(publishedAt asc)[0] { title, slug }
}`
