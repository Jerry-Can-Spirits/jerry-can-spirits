// The one Shopify API version every call names: Storefront, Admin GraphQL and
// Admin REST. Shopify retires a version about a year after release and then
// answers with the oldest one it still supports, so a stale number here means
// the code says one version and runs another. Three files each pinned their
// own until 10 Dec 2026 (2024-10, 2025-10 and 2026-01). Move it once a year
// at the latest, after reading the release notes for every version skipped:
// https://shopify.dev/changelog/release-notes
export const SHOPIFY_API_VERSION = '2026-10'
