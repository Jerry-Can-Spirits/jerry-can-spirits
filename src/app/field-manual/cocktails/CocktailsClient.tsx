'use client'

import { Fragment, useState, useEffect, useSyncExternalStore, ViewTransition } from 'react'
import { usePathname } from 'next/navigation'
import Link from 'next/link'
import Image from 'next/image'
import BackToTop from '@/components/BackToTop'
import { COCKTAIL_RETURN_KEY, type CocktailReturn } from '@/components/BackToCocktailsLink'
import ScrollRow from '@/components/ScrollRow'
import ScrollReveal from '@/components/ScrollReveal'
import { MEMBER_LABELS, SPIRIT_ROLLUPS, matchesSpiritChip, parseSpiritParams } from '@/lib/cocktail-facets'

// Ratings type
interface RatingsMap {
  [slug: string]: { count: number; average: number }
}

// Types for cocktail data from Sanity
interface CocktailIngredient {
  name: string
  amount: string
  description?: string
  ingredientRef?: {
    _id: string
    name: string
    slug: { current: string }
  }
}

interface CocktailVariant {
  name: string
  description: string
  difficulty: 'novice' | 'wayfinder' | 'trailblazer'
  ingredients: CocktailIngredient[]
  instructions: string[]
  note?: string
}

interface SanityCocktail {
  _id: string
  name: string
  slug: { current: string }
  description: string
  difficulty: 'novice' | 'wayfinder' | 'trailblazer' | string
  // Detail fields — only present on full queries, not list queries
  ingredients?: CocktailIngredient[]
  instructions?: string[]
  glassware?: {
    _id: string
    name: string
    slug: { current: string }
  }
  garnish?: string
  note?: string
  variants?: CocktailVariant[]
  family?: string
  baseSpirit?: string
  tags?: string[]
  featured?: boolean
  image?: string | null
  imageAlt?: string | null
}

// Tag display labels (convert values to readable format)
const tagLabels: Record<string, string> = {
  'high-abv': 'High-ABV',
  'low-abv': 'Low-ABV',
  'sessionable': 'Sessionable',
  'multi-spirit': 'Multi-Spirit',
  'spirit-forward': 'Spirit-Forward',
  'long-drink': 'Long Drink',
  'party': 'Party',
  'brunch': 'Brunch',
  'after-dinner': 'After-Dinner',
  'aperitif': 'Aperitif',
  'digestif': 'Digestif',
  'celebratory': 'Celebratory',
  'late-night': 'Late Night',
  'tiki': 'Tiki',
  'built': 'Built',
  'shaken': 'Shaken',
  'stirred': 'Stirred',
  'batchable': 'Batchable',
  'shot': 'Shot',
  'hot': 'Hot',
  'frozen': 'Frozen',
  'bitter': 'Bitter'
}

// Pagination settings
const ITEMS_PER_PAGE = 16

// On a phone the full list is one swipe row per family, and a row stops at
// this many cards with a "See all" card after them. Sours alone is over a
// hundred drinks, which is no row to swipe through (Dan, 10 Dec 2026).
const ROW_CAP = 8

const PHONE_QUERY = '(max-width: 767px)'
const subscribePhone = (onChange: () => void) => {
  const mq = window.matchMedia(PHONE_QUERY)
  mq.addEventListener('change', onChange)
  return () => mq.removeEventListener('change', onChange)
}

/** A facet page that exists for a filter value, passed down from the server. */
export interface FacetLink {
  label: string
  count: number
  href: string
}

interface CocktailsClientProps {
  cocktails: SanityCocktail[]
  /** Keyed by family value, e.g. "sours". Only self-canonical facets appear. */
  styleFacetLinks?: Record<string, FacetLink>
  /** Keyed by spirit FACET value, e.g. "rum" — not by raw baseSpirit. */
  spiritFacetLinks?: Record<string, FacetLink>
}

// Cards in a row rise one after another, left to right. The delay is for the
// grid only: in the phone's swipe row a card should appear as it is swiped in,
// not a beat later. Important, because the reveal's own transition outranks a
// plain utility.
const STAGGER = ['', 'md:delay-100!', 'md:delay-200!', 'md:delay-300!']

export default function CocktailsClient({
  cocktails,
  styleFacetLinks = {},
  spiritFacetLinks = {},
}: CocktailsClientProps) {
  const pathname = usePathname()

  // Filter states: defaults here, URL-seeded in the effect below.
  // useSearchParams() in a client component bails the whole subtree out of
  // server rendering, which left the grid absent from raw HTML for any
  // non-JS crawler. Reading window.location after mount keeps deep links
  // working while the first page of the grid server-renders.
  const [selectedFamily, setSelectedFamily] = useState<string>('all')
  const [selectedSpirit, setSelectedSpirit] = useState<string>('all')
  const [selectedSubtype, setSelectedSubtype] = useState<string | null>(null)
  const [selectedDifficulty, setSelectedDifficulty] = useState<string>('all')
  const [searchQuery, setSearchQuery] = useState<string>('')
  const [visibleCount, setVisibleCount] = useState<number>(ITEMS_PER_PAGE)
  const [sortBy, setSortBy] = useState<string>('default')
  // The phone list and the grid are both in the page and CSS shows one. Only
  // the one on show may name its pictures for the shared transition.
  const isPhone = useSyncExternalStore(subscribePhone, () => window.matchMedia(PHONE_QUERY).matches, () => false)

  // A card remembers itself when pressed, so "Browse All Cocktails" on the
  // drink's page can bring the reader back to it (BackToCocktailsLink).
  const rememberCard = (slug: string, card: string) => {
    try {
      const saved: CocktailReturn = { slug, card, url: window.location.pathname + window.location.search, visible: visibleCount }
      sessionStorage.setItem(COCKTAIL_RETURN_KEY, JSON.stringify(saved))
    } catch {
      // Storage blocked: the reader simply returns to the top of the list.
    }
  }

  // On a deliberate return, show as many cards as were showing and put the
  // pressed card back in view. The card may not exist until the filters read
  // from the URL have been applied, so look for it over a few frames.
  useEffect(() => {
    let saved: CocktailReturn | null = null
    try {
      saved = JSON.parse(sessionStorage.getItem(COCKTAIL_RETURN_KEY) ?? 'null') as CocktailReturn | null
      sessionStorage.removeItem(COCKTAIL_RETURN_KEY)
    } catch {
      return
    }
    if (!saved?.armed || saved.url !== window.location.pathname + window.location.search) return
    const card = saved.card
    setVisibleCount((count) => Math.max(count, saved.visible))
    let tries = 0
    let frame = requestAnimationFrame(function find() {
      const el = document.querySelector(`[data-cocktail-card="${CSS.escape(card)}"]`)
      if (el) el.scrollIntoView({ block: 'center', behavior: 'instant' })
      else if (tries++ < 30) frame = requestAnimationFrame(find)
    })
    return () => cancelAnimationFrame(frame)
  }, [])

  useEffect(() => {
    const sp = new URLSearchParams(window.location.search)
    const family = sp.get('family')
    const spirit = parseSpiritParams(sp.get('spirit'), sp.get('subtype'))
    const difficulty = sp.get('difficulty')
    const q = sp.get('q')
    const sort = sp.get('sort')
    if (family) setSelectedFamily(family)
    setSelectedSpirit(spirit.spirit)
    setSelectedSubtype(spirit.subtype)
    if (difficulty) setSelectedDifficulty(difficulty)
    if (q) setSearchQuery(q)
    if (sort) setSortBy(sort)
  }, [])
  const [ratings, setRatings] = useState<RatingsMap>({})
  const [ratingsLoaded, setRatingsLoaded] = useState<boolean>(false)

  const updateURL = (family: string, spirit: string, subtype: string | null, difficulty: string, q: string, sort: string) => {
    const sp = new URLSearchParams()
    if (family !== 'all') sp.set('family', family)
    if (spirit !== 'all') sp.set('spirit', spirit)
    if (subtype) sp.set('subtype', subtype)
    if (difficulty !== 'all') sp.set('difficulty', difficulty)
    if (q) sp.set('q', q)
    if (sort !== 'default') sp.set('sort', sort)
    const qs = sp.toString()
    // Straight to the history entry, not through the router. The filters are
    // applied here in the browser, so there is nothing to fetch, and
    // router.replace sent the reader to the top of the page on every chip
    // press even with scroll: false.
    window.history.replaceState(null, '', pathname + (qs ? `?${qs}` : ''))
  }

  // Fetch all ratings on mount
  useEffect(() => {
    async function fetchRatings() {
      try {
        const response = await fetch('/api/ratings?all=true')
        if (response.ok) {
          const data = await response.json() as { ratings?: RatingsMap }
          setRatings(data.ratings || {})
        }
      } catch (error) {
        console.error('Failed to fetch ratings:', error)
      } finally {
        setRatingsLoaded(true)
      }
    }
    fetchRatings()
  }, [])

  const getDifficultyColor = (difficulty: string) => {
    switch (difficulty.toLowerCase()) {
      case 'novice': return 'text-green-400 border-green-400/40 bg-green-400/10'
      case 'wayfinder': return 'text-yellow-400 border-yellow-400/40 bg-yellow-400/10'
      case 'trailblazer': return 'text-red-400 border-red-400/40 bg-red-400/10'
      default: return 'text-gold-400 border-gold-400/40 bg-gold-400/10'
    }
  }

  const getDifficultyLabel = (difficulty: string) => {
    switch (difficulty.toLowerCase()) {
      case 'novice': return 'Novice'
      case 'wayfinder': return 'Wayfinder'
      case 'trailblazer': return 'Trailblazer'
      default: return difficulty
    }
  }

  // A parent chip covers its whole rollup; a sub-type matches only itself.
  const matchesSpiritFilter = (spirit: string | undefined, filter: string) => {
    if (filter === 'all') return true
    if (selectedSubtype) return spirit === selectedSubtype
    return matchesSpiritChip(filter, spirit)
  }

  // Bi-directional faceted filtering - each filter affects all others
  // Step 1: Filter by search only (base pool)
  const searchFilteredCocktails = cocktails.filter(cocktail => {
    return !searchQuery ||
      cocktail.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
      cocktail.description.toLowerCase().includes(searchQuery.toLowerCase())
  })

  // Step 2: Apply all filters for final results
  const filteredCocktails = searchFilteredCocktails.filter(cocktail => {
    const matchesFamily = selectedFamily === 'all' || cocktail.family === selectedFamily
    const matchesSpirit = matchesSpiritFilter(cocktail.baseSpirit, selectedSpirit)
    const matchesDifficulty = selectedDifficulty === 'all' || cocktail.difficulty === selectedDifficulty
    return matchesFamily && matchesSpirit && matchesDifficulty
  })

  // Bi-directional available options - each considers OTHER filters but not itself
  // Available families = families in cocktails matching spirit + difficulty + search
  const cocktailsForFamilyOptions = searchFilteredCocktails.filter(cocktail => {
    const matchesSpirit = matchesSpiritFilter(cocktail.baseSpirit, selectedSpirit)
    const matchesDifficulty = selectedDifficulty === 'all' || cocktail.difficulty === selectedDifficulty
    return matchesSpirit && matchesDifficulty
  })
  const availableFamilies = new Set(cocktailsForFamilyOptions.map(c => c.family).filter(Boolean))

  // Available spirits = spirits in cocktails matching family + difficulty + search
  const cocktailsForSpiritOptions = searchFilteredCocktails.filter(cocktail => {
    const matchesFamily = selectedFamily === 'all' || cocktail.family === selectedFamily
    const matchesDifficulty = selectedDifficulty === 'all' || cocktail.difficulty === selectedDifficulty
    return matchesFamily && matchesDifficulty
  })
  const availableSpirits = new Set(cocktailsForSpiritOptions.map(c => c.baseSpirit).filter(Boolean))
  // The selected parent's sub-types, in rollup order, as a row under it. Only
  // when there is a choice to make: Vodka has one member and no second row.
  const subtypeOptions = (SPIRIT_ROLLUPS[selectedSpirit]?.members ?? []).filter(m => availableSpirits.has(m))

  // Available difficulties = difficulties in cocktails matching family + spirit + search
  const cocktailsForDifficultyOptions = searchFilteredCocktails.filter(cocktail => {
    const matchesFamily = selectedFamily === 'all' || cocktail.family === selectedFamily
    const matchesSpirit = matchesSpiritFilter(cocktail.baseSpirit, selectedSpirit)
    return matchesFamily && matchesSpirit
  })
  const availableDifficulties = new Set(cocktailsForDifficultyOptions.map(c => c.difficulty).filter(Boolean))

  // Get featured cocktails
  const featuredCocktails = filteredCocktails.filter(c => c.featured)

  // Sort cocktails based on selected sort option
  const sortedCocktails = [...filteredCocktails].sort((a, b) => {
    if (sortBy === 'top-rated') {
      const ratingA = ratings[a.slug.current]?.average || 0
      const ratingB = ratings[b.slug.current]?.average || 0
      const countA = ratings[a.slug.current]?.count || 0
      const countB = ratings[b.slug.current]?.count || 0
      // Sort by average rating first, then by count as tiebreaker
      if (ratingB !== ratingA) return ratingB - ratingA
      return countB - countA
    }
    // Default: alphabetical
    return a.name.localeCompare(b.name)
  })

  // Paginated cocktails for display
  const visibleCocktails = sortedCocktails.slice(0, visibleCount)
  const hasMoreCocktails = visibleCount < sortedCocktails.length

  // The facet pages for whatever is currently selected.
  //
  // These chips filter in place, which is what keeps family, spirit, difficulty
  // and sort combinable. That also means they never navigate, so a reader who
  // picks Sours has no way of discovering that a written Sours page exists. This
  // is the bridge between the two.
  //
  // The top-level spirit chips carry facet values (a rollup such as "rum", or a
  // raw value such as "champagne"), so the lookup is direct. A sub-type keeps
  // its parent's facet: picking White Rum still offers the rum page, since no
  // /spirit/white-rum/ page exists.
  const activeStyleFacet = selectedFamily !== 'all' ? styleFacetLinks[selectedFamily] : undefined
  const activeSpiritFacet = selectedSpirit !== 'all' ? spiritFacetLinks[selectedSpirit] : undefined
  const activeFacets = [activeStyleFacet, activeSpiritFacet].filter(Boolean) as FacetLink[]

  // Helper to render star rating display
  const renderStars = (average: number, count: number) => {
    if (count === 0) return null
    const fullStars = Math.floor(average)
    const hasHalfStar = average - fullStars >= 0.5
    return (
      <div className="flex items-center gap-1">
        <div className="flex">
          {[1, 2, 3, 4, 5].map((star) => (
            <svg
              key={star}
              className={`w-3.5 h-3.5 ${
                star <= fullStars
                  ? 'text-gold-400'
                  : star === fullStars + 1 && hasHalfStar
                    ? 'text-gold-400/50'
                    : 'text-jerry-green-600'
              }`}
              fill="currentColor"
              viewBox="0 0 20 20"
            >
              <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
            </svg>
          ))}
        </div>
        <span className="text-xs text-parchment-400">({count})</span>
      </div>
    )
  }

  // Reset pagination when filters change (bi-directional - no auto-reset of other filters)
  const handleFamilyChange = (family: string) => {
    setSelectedFamily(family)
    setVisibleCount(ITEMS_PER_PAGE)
    updateURL(family, selectedSpirit, selectedSubtype, selectedDifficulty, searchQuery, sortBy)
  }

  // Choosing a parent, including the one already chosen, clears its sub-type.
  const handleSpiritChange = (spirit: string) => {
    setSelectedSpirit(spirit)
    setSelectedSubtype(null)
    setVisibleCount(ITEMS_PER_PAGE)
    updateURL(selectedFamily, spirit, null, selectedDifficulty, searchQuery, sortBy)
  }

  const handleSubtypeChange = (subtype: string) => {
    const next = selectedSubtype === subtype ? null : subtype
    setSelectedSubtype(next)
    setVisibleCount(ITEMS_PER_PAGE)
    updateURL(selectedFamily, selectedSpirit, next, selectedDifficulty, searchQuery, sortBy)
  }

  const handleDifficultyChange = (difficulty: string) => {
    setSelectedDifficulty(difficulty)
    setVisibleCount(ITEMS_PER_PAGE)
    updateURL(selectedFamily, selectedSpirit, selectedSubtype, difficulty, searchQuery, sortBy)
  }

  const handleSearchChange = (query: string) => {
    setSearchQuery(query)
    setVisibleCount(ITEMS_PER_PAGE)
    updateURL(selectedFamily, selectedSpirit, selectedSubtype, selectedDifficulty, query, sortBy)
  }

  const handleSortChange = (sort: string) => {
    setSortBy(sort)
    setVisibleCount(ITEMS_PER_PAGE)
    updateURL(selectedFamily, selectedSpirit, selectedSubtype, selectedDifficulty, searchQuery, sort)
  }

  const handleShowMore = () => {
    setVisibleCount(prev => prev + ITEMS_PER_PAGE)
  }

  // Cocktail families for filter tabs
  const families = [
    { value: 'all', label: 'All Families' },
    { value: 'signature', label: 'Signature' },
    { value: 'sours', label: 'Sours' },
    { value: 'old-fashioneds', label: 'Old Fashioneds' },
    { value: 'highballs', label: 'Highballs' },
    { value: 'mules', label: 'Mules' },
    { value: 'fizzes', label: 'Fizzes' },
    { value: 'collins', label: 'Collins' },
    { value: 'iced-teas', label: 'Iced Teas' },
    { value: 'tiki', label: 'Tiki' },
    { value: 'slings', label: 'Slings' },
    { value: 'punches', label: 'Punches' },
    { value: 'cobblers', label: 'Cobblers' },
    { value: 'juleps', label: 'Juleps' },
    { value: 'smashes', label: 'Smashes' },
    { value: 'flips', label: 'Flips' },
    { value: 'toddies', label: 'Toddies' },
    { value: 'swizzles', label: 'Swizzles' },
    { value: 'spritz', label: 'Spritz' },
    { value: 'negronis', label: 'Negronis' },
    { value: 'martinis', label: 'Martinis' },
    { value: 'manhattans', label: 'Manhattans' },
    { value: 'shots-shooters', label: 'Shots & Shooters' },
    { value: 'mocktails', label: 'Mocktails' },
    { value: 'other', label: 'Other' }
  ]

  // Base spirits for filter tabs. The parents come from SPIRIT_ROLLUPS, the
  // same source as the /spirit/ pages; their sub-types appear as a row directly
  // after the chosen parent. Genever stands alone: it is not a style of gin.
  const spirits = [
    { value: 'all', label: 'All Spirits' },
    ...Object.entries(SPIRIT_ROLLUPS).map(([value, { label }]) => ({ value, label })),
    { value: 'genever', label: 'Genever' },
    { value: 'sherry', label: 'Sherry' },
    { value: 'vermouth', label: 'Vermouth' },
    { value: 'champagne', label: 'Champagne' },
    { value: 'liqueur', label: 'Liqueur' },
    { value: 'multiple', label: 'Multiple Spirits' },
    { value: 'non-alcoholic', label: 'Non-Alcoholic' }
  ]

  const difficulties = [
    { value: 'all', label: 'All Levels' },
    { value: 'novice', label: 'Novice' },
    { value: 'wayfinder', label: 'Wayfinder' },
    { value: 'trailblazer', label: 'Trailblazer' }
  ]

  // Named once: the heading over the grid and the row's own label.
  // The phone groups by family only while nothing else is ordering the list.
  const grouped = selectedFamily === 'all' && sortBy === 'default' && searchQuery.trim() === ''
  const knownFamilies = new Set(families.map((family) => family.value))
  const familyRows = families
    .slice(1)
    .map((family) => ({
      ...family,
      items: sortedCocktails.filter(
        (c) => (c.family && knownFamilies.has(c.family) ? c.family : 'other') === family.value,
      ),
    }))
    .filter((row) => row.items.length > 0)

  const showFamily = (family: string) => {
    handleFamilyChange(family)
    // After the list has redrawn: the page is thousands of pixels shorter by
    // then, and a scroll started before that is lost.
    requestAnimationFrame(() =>
      requestAnimationFrame(() =>
        document.getElementById('all-cocktails')?.scrollIntoView({ block: 'start', behavior: 'instant' }),
      ),
    )
  }

  const phoneCard = (cocktail: SanityCocktail, where: 'row' | 'list') => (
    <Link
      href={`/field-manual/cocktails/${cocktail.slug.current}/`}
      data-cocktail-card={`${where}:${cocktail.slug.current}`}
      onClick={() => rememberCard(cocktail.slug.current, `${where}:${cocktail.slug.current}`)}
      className="group block h-full bg-linear-to-br from-parchment-200/10 to-parchment-400/5 rounded-xl border border-gold-500/20 overflow-hidden"
    >
      {cocktail.image ? (
        <ViewTransition name={isPhone && !cocktail.featured ? `cocktail-${cocktail.slug.current}` : 'auto'} share="morph" default="none">
          <div className="relative aspect-4/3 bg-jerry-green-800/20">
            <Image
              src={cocktail.image}
              alt={cocktail.imageAlt || cocktail.name}
              fill
              className="object-cover"
              sizes="45vw"
            />
          </div>
        </ViewTransition>
      ) : (
        <div
          aria-hidden="true"
          className="flex aspect-4/3 items-center justify-center border-b border-gold-500/20 bg-gold-500/10 bg-[url('/images/topography-ink.svg')] bg-cover px-2"
        >
          <span className="text-center font-serif text-xs uppercase tracking-[0.2em] text-jerry-green-800">
            {families.find((family) => family.value === cocktail.family)?.label ?? 'Cocktail'}
          </span>
        </div>
      )}
      <div className="space-y-1 p-3">
        <p className="font-serif text-base font-bold leading-snug text-white">{cocktail.name}</p>
        <p className="text-xs text-parchment-300">{getDifficultyLabel(cocktail.difficulty)}</p>
      </div>
    </Link>
  )

  const listHeading = selectedFamily === 'all' && selectedSpirit === 'all'
    ? 'All Cocktails'
    : selectedFamily !== 'all'
      ? families.find(f => f.value === selectedFamily)?.label
      : selectedSubtype
        ? MEMBER_LABELS[selectedSubtype]
        : spirits.find(s => s.value === selectedSpirit)?.label

  if (cocktails.length === 0) {
    return (
      <main className="min-h-screen py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center">
            <h1 className="text-3xl font-serif font-bold text-white mb-4">Coming Soon</h1>
            <p className="text-parchment-300 mb-8">
              Our signature cocktail recipes are being crafted. Check back soon for expertly designed drinks and classic recipes.
            </p>
            <Link
              href="/field-manual/"
              className="inline-flex items-center px-6 py-3 bg-gold-500 hover:bg-gold-400 text-jerry-green-900 font-semibold rounded-lg transition-colors"
            >
              Back to Field Manual
            </Link>
          </div>
        </div>
      </main>
    )
  }

  return (
    <main>
      {/* Filters Section. Continues the hero's dark band; the featured row
          below is the page's light band and the full grid returns to dark,
          so a long listing has somewhere to mark progress against. */}
      <section className="band-dark pb-12">
       <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="bg-linear-to-br from-parchment-200/10 to-parchment-400/5 backdrop-blur-sm rounded-xl p-6 border border-gold-500/20">
          <div className="space-y-6">
            {/* Search Bar */}
            <div className="relative">
              <label htmlFor="cocktail-search" className="sr-only">Search cocktails</label>
              <input
                type="text"
                id="cocktail-search"
                name="cocktail-search"
                placeholder="Search cocktails..."
                value={searchQuery}
                onChange={(e) => handleSearchChange(e.target.value)}
                className="w-full px-4 py-3 pl-12 bg-jerry-green-800/40 border border-gold-500/20 rounded-lg text-white placeholder-parchment-400 focus:outline-hidden focus:border-gold-400/40 transition-colors"
              />
              <svg className="absolute left-4 top-1/2 transform -translate-y-1/2 w-5 h-5 text-gold-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
              </svg>
            </div>

            {/* Cocktail Family Filter Tabs */}
            <div>
              <h3 className="text-sm font-semibold text-gold-300 mb-3 uppercase tracking-wider">Cocktail Family</h3>
              <div className="flex flex-wrap gap-2">
                {families
                  .filter(family => family.value === 'all' || availableFamilies.has(family.value))
                  .map((family) => (
                  <button
                    key={family.value}
                    onClick={() => handleFamilyChange(family.value)}
                    className={`px-4 py-2 rounded-lg text-sm font-semibold transition-all duration-300 ${
                      selectedFamily === family.value
                        ? 'bg-gold-500/20 text-gold-300 border border-gold-500/40'
                        : 'bg-jerry-green-800/40 text-parchment-300 border border-gold-500/20 hover:bg-jerry-green-800/60'
                    }`}
                  >
                    {family.label}
                  </button>
                ))}
              </div>
            </div>

            {/* Base Spirit Filter Tabs */}
            <div>
              <h3 className="text-sm font-semibold text-gold-300 mb-3 uppercase tracking-wider">Base Spirit</h3>
              <div className="flex flex-wrap gap-2">
                {spirits
                  .filter(spirit => {
                    if (spirit.value === 'all') return true
                    const rollup = SPIRIT_ROLLUPS[spirit.value]
                    return rollup
                      ? rollup.members.some(m => availableSpirits.has(m))
                      : availableSpirits.has(spirit.value)
                  })
                  .map((spirit) => (
                  <Fragment key={spirit.value}>
                    <button
                      id={`spirit-chip-${spirit.value}`}
                      onClick={() => handleSpiritChange(spirit.value)}
                      className={`px-4 py-2 rounded-lg text-sm font-semibold transition-all duration-300 ${
                        selectedSpirit === spirit.value
                          ? 'bg-gold-500/20 text-gold-300 border border-gold-500/40'
                          : 'bg-jerry-green-800/40 text-parchment-300 border border-gold-500/20 hover:bg-jerry-green-800/60'
                      }`}
                    >
                      {spirit.label}
                    </button>
                    {selectedSpirit === spirit.value && (subtypeOptions.length > 1 || selectedSubtype) && (
                      <div
                        role="group"
                        aria-labelledby={`spirit-chip-${spirit.value}`}
                        className="basis-full flex flex-wrap gap-2 pl-3 border-l border-gold-500/20"
                      >
                        {subtypeOptions.map((subtype) => (
                          <button
                            key={subtype}
                            onClick={() => handleSubtypeChange(subtype)}
                            aria-pressed={selectedSubtype === subtype}
                            className={`px-3 py-2 rounded-lg text-sm font-semibold transition-all duration-300 ${
                              selectedSubtype === subtype
                                ? 'bg-gold-500/20 text-gold-300 border border-gold-500/40'
                                : 'bg-jerry-green-800/40 text-parchment-300 border border-gold-500/20 hover:bg-jerry-green-800/60'
                            }`}
                          >
                            {MEMBER_LABELS[subtype] ?? subtype}
                          </button>
                        ))}
                      </div>
                    )}
                  </Fragment>
                ))}
              </div>
            </div>

            {/* Difficulty Filter */}
            <div>
              <h3 className="text-sm font-semibold text-gold-300 mb-3 uppercase tracking-wider">Difficulty Level</h3>
              <div className="flex flex-wrap gap-2">
                {difficulties
                  .filter(difficulty => difficulty.value === 'all' || availableDifficulties.has(difficulty.value as 'novice' | 'wayfinder' | 'trailblazer'))
                  .map((difficulty) => (
                  <button
                    key={difficulty.value}
                    onClick={() => handleDifficultyChange(difficulty.value)}
                    className={`px-4 py-2 rounded-lg text-sm font-semibold transition-all duration-300 ${
                      selectedDifficulty === difficulty.value
                        ? 'bg-gold-500/20 text-gold-300 border border-gold-500/40'
                        : 'bg-jerry-green-800/40 text-parchment-300 border border-gold-500/20 hover:bg-jerry-green-800/60'
                    }`}
                  >
                    {difficulty.label}
                  </button>
                ))}
              </div>
            </div>

            {/* The full page for whatever is selected. Only shown when a facet
                page actually exists for it: a thin family has no page worth
                sending anyone to, and the mocktails duplicate canonicalises
                elsewhere. The count is the whole facet, not the filtered view,
                which is why it is labelled as the full page rather than as
                these results. */}
            {activeFacets.length > 0 && (
              <div className="flex flex-wrap items-center gap-3 p-4 bg-jerry-green-800/30 rounded-lg border border-gold-500/20">
                <span className="text-parchment-300 text-sm">These have their own pages</span>
                {activeFacets.map((facet) => (
                  <Link
                    key={facet.href}
                    href={facet.href}
                    className="inline-flex items-center gap-2 px-4 py-2 bg-gold-500/20 border border-gold-500/40 text-gold-300 rounded-lg hover:bg-gold-500/30 transition-colors text-sm font-semibold"
                  >
                    {facet.label}
                    <span className="text-parchment-400 font-normal">{facet.count}</span>
                  </Link>
                ))}
              </div>
            )}

            {/* Results count and Sort */}
            <div className="flex flex-wrap items-center justify-between gap-4">
              <div className="text-parchment-300 text-sm">
                <span className={grouped ? 'hidden md:inline' : ''}>Showing <span className="text-gold-300 font-semibold">{Math.min(visibleCount, sortedCocktails.length)}</span> of </span><span className="text-gold-300 font-semibold">{sortedCocktails.length}</span> {sortedCocktails.length === 1 ? 'cocktail' : 'cocktails'}
              </div>

              {/* Sort Options */}
              <div className="flex items-center gap-3">
                <span className="text-sm text-parchment-400">Sort:</span>
                <div className="flex gap-2">
                  <button
                    onClick={() => handleSortChange('default')}
                    className={`px-3 py-1.5 rounded-lg text-sm font-medium transition-all duration-300 ${
                      sortBy === 'default'
                        ? 'bg-gold-500/20 text-gold-300 border border-gold-500/40'
                        : 'bg-jerry-green-800/40 text-parchment-300 border border-gold-500/20 hover:bg-jerry-green-800/60'
                    }`}
                  >
                    A-Z
                  </button>
                  <button
                    onClick={() => handleSortChange('top-rated')}
                    disabled={!ratingsLoaded}
                    className={`px-3 py-1.5 rounded-lg text-sm font-medium transition-all duration-300 flex items-center gap-1.5 ${
                      sortBy === 'top-rated'
                        ? 'bg-gold-500/20 text-gold-300 border border-gold-500/40'
                        : 'bg-jerry-green-800/40 text-parchment-300 border border-gold-500/20 hover:bg-jerry-green-800/60'
                    } ${!ratingsLoaded ? 'opacity-50 cursor-wait' : ''}`}
                  >
                    <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 20 20">
                      <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
                    </svg>
                    Top Rated
                  </button>
                </div>
              </div>
            </div>
          </div>
        </div>
       </div>
      </section>

      {/* Featured Cocktails */}
      {featuredCocktails.length > 0 && (
        <section className="band-light py-12">
         <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-3xl font-serif font-bold text-gold-400 mb-6 flex items-center gap-2">
            <span className="text-gold-400">★</span>
            Featured Cocktails
          </h2>
          <ScrollRow
            ariaLabel="Featured cocktails"
            cols="md:grid-cols-2 lg:grid-cols-3"
            items={featuredCocktails.map((cocktail, index) => (
              <ScrollReveal key={cocktail._id} className={`h-full ${STAGGER[index % 3]}`}>
              <Link
                href={`/field-manual/cocktails/${cocktail.slug.current}/`}
                data-cocktail-card={`featured:${cocktail.slug.current}`}
                onClick={() => rememberCard(cocktail.slug.current, `featured:${cocktail.slug.current}`)}
                className="group block h-full bg-linear-to-br from-parchment-200/10 to-parchment-400/5 backdrop-blur-sm rounded-xl border border-gold-500/30 overflow-hidden hover:border-gold-400/60 transition-all duration-300 hover:scale-105 hover:shadow-xl"
              >
                {/* Image */}
                {cocktail.image && (
                  <ViewTransition name={`cocktail-${cocktail.slug.current}`} share="morph" default="none">
                  <div className="relative aspect-4/3 bg-jerry-green-800/20">
                    <Image
                      src={cocktail.image}
                      alt={cocktail.imageAlt || cocktail.name}
                      fill
                      quality={90}
                      className="object-cover group-hover:scale-110 transition-transform duration-500"
                      sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 25vw"
                    />
                    <div className="absolute top-3 right-3 px-2 py-1 bg-gold-500/90 backdrop-blur-sm rounded-full">
                      <span className="text-jerry-green-900 text-xs font-bold">★ Featured</span>
                    </div>
                  </div>
                  </ViewTransition>
                )}

                {/* Content */}
                <div className="p-6 space-y-3">
                  <div className="flex items-start justify-between gap-2">
                    <h3 className="text-xl font-serif font-bold text-white group-hover:text-gold-300 transition-colors">
                      {cocktail.name}
                    </h3>
                    <span className={`px-2 py-1 rounded-full border text-xs font-semibold whitespace-nowrap ${getDifficultyColor(cocktail.difficulty)}`}>
                      {getDifficultyLabel(cocktail.difficulty)}
                    </span>
                  </div>

                  <p className="text-parchment-300 text-sm leading-relaxed line-clamp-3">
                    {cocktail.description}
                  </p>

                  {/* Tags */}
                  {cocktail.tags && cocktail.tags.length > 0 && (
                    <div className="flex flex-wrap gap-1">
                      {cocktail.tags.slice(0, 3).map((tag) => (
                        <span
                          key={tag}
                          className="px-2 py-0.5 bg-jerry-green-800/60 border border-gold-500/20 text-parchment-300 rounded-sm text-xs"
                        >
                          {tagLabels[tag] || tag}
                        </span>
                      ))}
                      {cocktail.tags.length > 3 && (
                        <span className="px-2 py-0.5 text-parchment-400 text-xs">
                          +{cocktail.tags.length - 3}
                        </span>
                      )}
                    </div>
                  )}

                  {/* Rating and variations row */}
                  <div className="flex items-center justify-between">
                    {ratings[cocktail.slug.current] && renderStars(
                      ratings[cocktail.slug.current].average,
                      ratings[cocktail.slug.current].count
                    )}
                    {cocktail.variants && cocktail.variants.length > 0 && (
                      <p className="text-gold-400 text-xs">
                        {cocktail.variants.length + 1} variations
                      </p>
                    )}
                  </div>

                  <div className="flex items-center gap-2 text-gold-300 text-sm font-semibold pt-2">
                    <span>View Full Recipe</span>
                    <svg className="w-4 h-4 group-hover:translate-x-1 transition-transform" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
                    </svg>
                  </div>
                </div>
              </Link>
              </ScrollReveal>
            ))}
          />
         </div>
        </section>
      )}

      {/* All Cocktails Grid */}
      <section id="all-cocktails" className="band-dark py-12 scroll-mt-24">
       <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <h2 className="text-3xl font-serif font-bold text-white mb-6">
          {listHeading}
        </h2>

        {filteredCocktails.length === 0 ? (
          <div className="text-center py-16 bg-jerry-green-800/20 rounded-xl border border-gold-500/20">
            <p className="text-parchment-400 text-lg">No cocktails match your filters</p>
            <button
              onClick={() => {
                setSelectedFamily('all')
                setSelectedSpirit('all')
                setSelectedSubtype(null)
                setSelectedDifficulty('all')
                setSearchQuery('')
                setVisibleCount(ITEMS_PER_PAGE)
                updateURL('all', 'all', null, 'all', '', sortBy)
              }}
              className="mt-4 px-6 py-3 bg-gold-500/20 border border-gold-500/40 text-gold-300 rounded-lg hover:bg-gold-500/30 transition-colors"
            >
              Clear Filters
            </button>
          </div>
        ) : (
          <>
          <div className="md:hidden">
            {grouped ? (
              <div className="space-y-8">
                {familyRows.map((row) => (
                  <section key={row.value} aria-labelledby={`family-row-${row.value}`}>
                    <div className="mb-3 flex items-baseline justify-between gap-3">
                      <h3 id={`family-row-${row.value}`} className="font-serif text-xl font-bold text-white">
                        {row.label}
                      </h3>
                      {row.items.length > ROW_CAP ? (
                        <button
                          type="button"
                          onClick={() => showFamily(row.value)}
                          className="text-sm font-semibold text-gold-300 underline decoration-dotted underline-offset-4"
                        >
                          See all {row.items.length}
                        </button>
                      ) : (
                        <span className="text-sm text-parchment-300">{row.items.length}</span>
                      )}
                    </div>
                    <ul className="-mx-4 flex snap-x snap-mandatory scroll-px-4 gap-3 overflow-x-auto px-4 pb-2 sm:-mx-6 sm:scroll-px-6 sm:px-6">
                      {row.items.slice(0, ROW_CAP).map((cocktail) => (
                        <li key={cocktail._id} className="w-[42vw] shrink-0 snap-start sm:w-[30vw]">
                          {phoneCard(cocktail, 'row')}
                        </li>
                      ))}
                      {row.items.length > ROW_CAP && (
                        <li className="w-[42vw] shrink-0 snap-start sm:w-[30vw]">
                          <button
                            type="button"
                            onClick={() => showFamily(row.value)}
                            className="flex h-full w-full items-center justify-center rounded-xl border border-gold-500/40 bg-linear-to-r from-gold-500/20 to-gold-600/20 p-4 text-center text-sm font-semibold text-gold-300"
                          >
                            See all {row.items.length} {row.label}
                          </button>
                        </li>
                      )}
                    </ul>
                  </section>
                ))}
              </div>
            ) : (
              <ul className="grid grid-cols-2 gap-3">
                {visibleCocktails.map((cocktail) => (
                  <li key={cocktail._id}>{phoneCard(cocktail, 'list')}</li>
                ))}
              </ul>
            )}
          </div>
          <div className="hidden md:block">
          <ScrollRow
            ariaLabel={listHeading}
            cols="md:grid-cols-2 lg:grid-cols-4"
            items={visibleCocktails.map((cocktail, index) => (
              <ScrollReveal key={cocktail._id} className={`h-full ${STAGGER[index % 4]}`}>
              <Link
                href={`/field-manual/cocktails/${cocktail.slug.current}/`}
                data-cocktail-card={`grid:${cocktail.slug.current}`}
                onClick={() => rememberCard(cocktail.slug.current, `grid:${cocktail.slug.current}`)}
                className="group block h-full bg-linear-to-br from-parchment-200/10 to-parchment-400/5 backdrop-blur-sm rounded-xl border border-gold-500/20 overflow-hidden hover:border-gold-400/40 transition-all duration-300 hover:scale-105"
              >
                {/* Image */}
                {cocktail.image ? (
                  <ViewTransition name={cocktail.featured || isPhone ? 'auto' : `cocktail-${cocktail.slug.current}`} share="morph" default="none">
                  <div className="relative aspect-4/3 bg-jerry-green-800/20">
                    <Image
                      src={cocktail.image}
                      alt={cocktail.imageAlt || cocktail.name}
                      fill
                      quality={90}
                      className="object-cover group-hover:scale-110 transition-transform duration-500"
                      sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 25vw"
                    />
                  </div>
                  </ViewTransition>
                ) : (
                  <div
                    aria-hidden="true"
                    className="flex aspect-4/3 items-center justify-center border-b border-gold-500/20 bg-gold-500/10 bg-[url('/images/topography-ink.svg')] bg-cover px-4"
                  >
                    <span className="text-center font-serif text-sm uppercase tracking-[0.2em] text-jerry-green-800">
                      {families.find((family) => family.value === cocktail.family)?.label ?? 'Cocktail'}
                    </span>
                  </div>
                )}

                {/* Content */}
                <div className="p-6 space-y-3">
                  <div className="flex items-start justify-between gap-2">
                    <h3 className="text-xl font-serif font-bold text-white group-hover:text-gold-300 transition-colors">
                      {cocktail.name}
                    </h3>
                    <span className={`px-2 py-1 rounded-full border text-xs font-semibold whitespace-nowrap ${getDifficultyColor(cocktail.difficulty)}`}>
                      {getDifficultyLabel(cocktail.difficulty)}
                    </span>
                  </div>

                  <p className="text-parchment-300 text-sm leading-relaxed line-clamp-3">
                    {cocktail.description}
                  </p>

                  {/* Tags */}
                  {cocktail.tags && cocktail.tags.length > 0 && (
                    <div className="flex flex-wrap gap-1">
                      {cocktail.tags.slice(0, 3).map((tag) => (
                        <span
                          key={tag}
                          className="px-2 py-0.5 bg-jerry-green-800/60 border border-gold-500/20 text-parchment-300 rounded-sm text-xs"
                        >
                          {tagLabels[tag] || tag}
                        </span>
                      ))}
                      {cocktail.tags.length > 3 && (
                        <span className="px-2 py-0.5 text-parchment-400 text-xs">
                          +{cocktail.tags.length - 3}
                        </span>
                      )}
                    </div>
                  )}

                  {/* Rating and variations row */}
                  <div className="flex items-center justify-between">
                    {ratings[cocktail.slug.current] && renderStars(
                      ratings[cocktail.slug.current].average,
                      ratings[cocktail.slug.current].count
                    )}
                    {cocktail.variants && cocktail.variants.length > 0 && (
                      <p className="text-gold-400 text-xs">
                        {cocktail.variants.length + 1} variations
                      </p>
                    )}
                  </div>

                  <div className="flex items-center gap-2 text-gold-300 text-sm font-semibold pt-2">
                    <span>View Full Recipe</span>
                    <svg className="w-4 h-4 group-hover:translate-x-1 transition-transform" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
                    </svg>
                  </div>
                </div>
              </Link>
              </ScrollReveal>
            ))}
          />
          </div>
          </>
        )}

        {/* Show More Button */}
        {hasMoreCocktails && sortedCocktails.length > 0 && (
          <div className={`mt-10 text-center ${grouped ? 'hidden md:block' : ''}`}>
            <button
              onClick={handleShowMore}
              className="inline-flex items-center gap-2 px-8 py-4 bg-linear-to-r from-gold-500/20 to-gold-600/20 border border-gold-500/40 text-gold-300 rounded-xl hover:from-gold-500/30 hover:to-gold-600/30 hover:border-gold-400/60 transition-all duration-300 font-semibold"
            >
              <span>Show More Cocktails</span>
              <span className="text-parchment-400 text-sm">
                ({sortedCocktails.length - visibleCount} remaining)
              </span>
              <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
              </svg>
            </button>
          </div>
        )}
       </div>
      </section>

      {/* Back to Top Button */}
      <BackToTop />
    </main>
  )
}
