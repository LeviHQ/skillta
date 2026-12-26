# Project architecture rules

- Newly Startup's supplied badge is shared by ticker and footer via NewlyStartupBadge; scale its artwork proportionally to neighboring responsive badge heights and preserve its data-ld attribute in prerendered HTML too, for consistent directory verification.

- Public research uses pure, deduplicated authored-catalog calculations shared by React, static HTML, Markdown, FAQ and discovery; label shares describe editorial content, never measured labor markets. Source-version dates change only with verified source edits.

- AI-readable exports use an enumerated public Markdown registry and shared authored content at build time; never fetch user histories or publish personalized outputs. Static hosting serves suffix alternates; request-time negotiation requires a separately supported edge host.
- Generate public Markdown before production builds and prerender research from shared pure content helpers, so published files and crawler snapshots stay consistent with the visible report.
- Include both source and script test files in the default test suite, so publication checks cannot silently be skipped.

- External learning/source references use a shared official-destination registry and text-only Markdown transformation; existing links and code remain intact to avoid guessing specific report citations.

- Theme state uses `next-themes` with class-based light/dark tokens and defaults to light, so every screen shares one persisted preference while retaining user choice.
- Achievement badges are immutable JSON snapshots stored behind the Firebase-authenticated `firebase-data` function, so earned quiz and resume cards remain private and historically accurate.
- Homepage product-proof content lives in a dedicated sample-results section before pricing, so buyers can inspect representative outputs without coupling it to checkout logic.
- Routed content pages use a wrapping, top-right visible breadcrumb; the homepage and 404 page intentionally omit it for a cleaner entry state.
- Advertising eligibility is centralized in PlanContext with account-scoped entitlement resolution; ad components never request scripts while auth or paid status is unknown, preventing paid-user ad flashes and stale-account leakage.
- Responsive advertising runs in a sandboxed iframe per placement so third-party globals cannot collide and unmounting stops the placement without a full-page reload.
- Country sub-section pages stay reachable but canonicalise to their country hub and stay out of the sitemap, and the hub carries the country-specific salary data, so search engines see one strong page per country. Googlebot gets its own robots group that also blocks `*.md`; AI crawlers keep Markdown access.
