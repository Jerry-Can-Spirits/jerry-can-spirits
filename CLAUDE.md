# Jerry Can Spirits — Claude Code Instructions

## About the Brand

Jerry Can Spirits is a veteran-owned British craft spirits house. Founded by two Royal Signals veterans. Bootstrapped. No investors. No shortcuts.

First expression: Expedition Spiced. Caribbean rum base. Macerated by our British partner distillery. Real ingredients. No artificial flavourings.

Jerry Can Spirits is a **spirits house, not a rum brand**. Expedition is the range; Expedition Spiced Rum is the current expression. Write the company as a British spirits house whose first expression is a rum — never as "a rum brand", "we make rum", or "our rum" standing in for the company. "Our rum" is correct for the liquid and wrong for the business. Full range-language rules are in `docs/VOICE.md`.

Price: £40. £45 was trialled and did not work; the price came back to £40 on 25 August 2026 for a week, framed as a community challenge, with 50 bottles sold treated as proof that £40 is the right price. This line records what the price is — never quote it in code or copy. Every surface reads the price live from Shopify (Audit 8 PR B removed `rrp_p`; PR #1206 removed `trade_standard_case_p` after it drifted £18 a case behind the shop).
5% of profits support military charities.
Launch date: April 6, 2026.
Website: jerrycanspirits.co.uk

## Provenance and process claims require founder sign-off

Claims about where or how the rum is produced (distillation location, water source, where the molasses comes from, sourcing, the named or unnamed producer) carry legal exposure and must not be added, changed, or restored without explicit founder sign-off. The approved framing is British, small batches, Caribbean rum base, and "macerated by our British partner distillery" as the only production formulation (never "macerated at", never "made at", never "blended"). The standing ingredient formulation is "seven real spices, two natural sweeteners, and bourbon oak"; never a bare botanicals count, and no bottle count in brand-level copy (counts are batch attributes). Do not assert a Welsh location or a specific water source. Molasses itself is not banned (founder decision, December 2026): rum is a sugar cane spirit and most of it starts as molasses, so copy may say so. What is banned is a source for it. The rule was written because a Welsh molasses source was promised and never evidenced, so never say where the molasses comes from. When a task touches this class of copy, apply the copy discipline: remove a claim only where deletion leaves a clean, truthful sentence, otherwise stop and report rather than invent replacement copy. Run the grep in `docs/PROVENANCE_CHECKLIST.md` before shipping any copy change.

Claims about commercial relationships are the same class of claim. **No affiliate programme is live**: no links, no programme, no relationship with Master of Malt or any retailer. The `budgetLink`/`premiumLink` fields were retired with the affiliate storefront (#1167), and #1409 removed `recommendedBrands`, `budget`, `premium` and `rrp` from the ingredient schema; no shopping field remains. Publish no affiliate disclosure until a programme exists — a disclosure of a relationship we do not have misstates our commercial position just as an undisclosed real one would.

---

## The document set

Five documents govern work here. This file is the working contract; read the others when their territory comes up, and treat them as binding:

- `docs/VOICE.md` — voice, tone, and writing rules. **Read it before writing any customer-facing copy.** The hard rules are summarised below, but the full reference (language lists, messaging hierarchy, product facts, hooks) lives there.
- `docs/COCKTAIL_CONTENT_STANDARD.md` — the cocktail-page specification: what each section is for, how long it should be, and what never to do. **Read it before writing or editing any cocktail page.** Its first rule is the one most often broken: write about the drink, never about the page.
- `docs/SECURITY.md` — the security baseline: headers, CSP, secrets, consent gating, disclosure. Read it before touching anything security-relevant.
- `docs/CONTRIBUTING.md` — the actual git workflow in detail.
- `docs/BRAND_GUIDELINES.md` — trademark, logo, colour, and legal usage rules.

**This repo is public, so new working documents do not go in it.** New design specs, implementation plans, briefs and batch notes (including anything a planning or brainstorming skill would write to `docs/superpowers/` or `docs/plans/`) go in the private workspace at `C:\Users\DanielFreeman\JCS-ops\`: in-flight plans in `plans\`, finished documents in `archive\YYYY-MM\`. That workspace's `SOURCE-OF-TRUTH.md` is the one living file for facts, system IDs, work in flight, open decisions and the done log; read it at the start of a session and record outcomes there, never in a new root file. The few plans already in `docs/plans/` and `docs/superpowers/` stay as records; `docs/` otherwise holds only the standing references the site is built and written against. Nothing with customer, pricing, credential or partner detail is ever committed here.

---

## Technical Stack

- Next.js 15 (App Router) + Sanity CMS + Shopify Storefront API, deployed as a Cloudflare Worker via OpenNext (`@opennextjs/cloudflare`; see `wrangler.jsonc`, `open-next.config.ts`)
- Tailwind CSS, TypeScript. Runs on the Cloudflare Workers runtime (workerd, Node-compat; routes use `runtime = 'nodejs'`), not the Next.js Edge runtime
- Cookiebot for GDPR consent management (manual blocking mode: every tracker gates itself on Cookiebot consent in its own component)
- GA4 + Google Ads via window.gtag() with Consent Mode v2
- Sentry for error tracking
- All third-party trackers are consent-gated via CookiebotOnAccept events

### Key Architecture Decisions
- Checkout is on Shopify's domain (headless) — not Next.js
- Field Manual content (cocktails, ingredients, equipment) lives in Sanity CMS
- FAQs live in Sanity, on the document they belong to: the `faqs` array on `product`, and the same field on cocktails, ingredients, equipment and guides. `FAQAccordion` renders them all; `ProductFAQ` wraps it to add the FAQPage JSON-LD. On cocktails, ingredients, equipment and guides an FAQ may also carry `answerRich` (portable text with inline links, shared field `faqAnswerRich`); when present it is what the page shows and what the FAQPage schema carries, and `answer` is only the plain copy, as guide sections keep `content` beside `contentRich`. Not Shopify metafields, which this file claimed until 2026-09-24 although the July SEO audit had already recorded the correction.
- Caching is four layers, not two. Response headers come from `next.config.ts` and `public/_headers`. The Worker keeps its own edge cache (`cloudflare-worker-entry.mjs` with `src/lib/edge-cache.ts`), keyed on the build id since 2026-09-24 because a URL-keyed entry survived a deploy and served HTML naming a stylesheet that no longer existed. Under those, OpenNext holds an R2 incremental cache and a D1 tag cache (`open-next.config.ts`, #1252). When something serves stale, work out which of the four before changing any of them.
- `longDescription` portable text is rendered via `src/components/FieldManualPortableText.tsx`
- `trailingSlash: true`: every internal link and JSON-LD URL must end in `/` (e.g. `/shop/product/<handle>/`, `/shop/<collection>/`) or it 308-redirects and wastes crawl budget. The same applies to `revalidatePath`: a cached page's tag is its rendered path with the slash, so `revalidatePath('/guides')` matches nothing and `revalidatePath('/guides/')` refreshes the page (the `'/shop/[collection]', 'page'` form is the exception; route-pattern tags carry no slash)

---

## Git Workflow — Non-Negotiable

Trunk-based: every piece of work gets a fresh branch off up-to-date `origin/main`, ships as a PR to `main`, and merges only with CI green. Never commit directly to main; never reuse a merged branch. Full detail: `docs/CONTRIBUTING.md`.

```
git fetch origin && git checkout -b feat/description-of-work origin/main
```

---

## Coding Standards

- TypeScript throughout. No `any` unless unavoidable, use `unknown` with a cast instead.
- Do not create new files unless genuinely necessary. Prefer editing existing files.
- Do not add comments, docstrings, or type annotations to code that was not changed.
- Do not add error handling for scenarios that cannot happen.
- Do not over-engineer. The minimum complexity that solves the problem is correct.
- Tailwind classes only. No inline styles except where Tailwind cannot reach.
- Server components by default. `'use client'` only when interactivity requires it.

---

## Brand Voice — the hard rules

Measured. Grounded. Disciplined. Direct. Write like a founder who means it.

- No em-dashes in any content.
- No emojis in any content.
- No exclamation marks unless in direct quoted speech.
- No hype language, no manufactured urgency, no crowd addressing.
- No superlatives unless they can be proven.
- One CTA per piece of content. Write to one person, never a crowd.
- Short sentences. No padding. If a sentence does not add meaning, remove it.

The full voice reference — language to use and avoid, messaging hierarchy, product facts, what the brand is not, hook structure — is `docs/VOICE.md`. Read it before writing copy; do not write from this summary alone.

---

## Field Manual Content (Sanity CMS)

The Field Manual is the brand's cocktail and ingredient education hub. Three content types:

- **Cocktails** — recipe pages with structured data (Recipe schema), ratings, related guides
- **Ingredients** — detail pages with flavour profiles, structured facts (strength, legal category, allergens, keeping), house prep and substitutes
- **Equipment** — bar tool guides with specifications, care instructions, related cocktails

All rich editorial content goes in the `longDescription` portable text field in Sanity Studio. This renders via `FieldManualPortableText` using `next-sanity`'s `PortableText`. Use H2, H3, H4 headings — all are styled. H1 is suppressed (renders as H2 visually).

### Cocktail Keywords (JSON-LD)
The `keywords` field in each cocktail document is a `string[]`. It is fetched and merged into the Recipe structured data. Enter natural search terms, not slugs. The code also appends `name`, `family`, and `baseSpirit` automatically. Do not enter raw tag values.

### Allergens
An ingredient page has to name an allergen a reader could not guess from the
page's own title: almond in orgeat, anchovy in Worcestershire sauce, celery
seed in a celery salt rim. `scripts/audit-allergens.ts` holds the register and
checks it against published prose; run it after any ingredient content change.
Allergens that follow from what the ingredient plainly is (egg in egg white,
sulphites in sherry) are tracked but deliberately not repeated on every page.

### "Need the Rum?" CTA
Only renders on cocktails where `baseSpirit === 'spiced-rum'`. Intentional — it is inaccurate on non-Jerry Can cocktails.

---

## SEO Approach

- Meta titles and descriptions come from Sanity CMS fields where populated, with code fallbacks.
- Recipe JSON-LD structured data is generated on each cocktail page for Google rich results.
- Target low-competition, high-intent keywords first. See `memory/seo-keywords.md`.
- The Field Manual is the primary SEO vehicle — educational content, long-tail recipe searches.

---

## Cross-repo sessions

The sibling repo (`../pour-iq`) is granted via `additionalDirectories` in `.claude/settings.json`. The sibling's CLAUDE.md does NOT load automatically: before editing any file in the sibling repo, read its CLAUDE.md first and obey it, treating its rules as binding for any files edited there.
