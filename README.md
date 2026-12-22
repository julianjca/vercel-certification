# Vercel Daily

A news publication built with Next.js 16 for the Vercel Partner Certification. Articles, breaking news, trending stories and subscriptions all come from the Vercel Daily News API.

## Getting started

```bash
pnpm install
cp .env.example .env.local   # then fill in VERCEL_PROTECTION_BYPASS
pnpm dev
```

`VERCEL_PROTECTION_BYPASS` is the API's protection bypass token. Add it to the deployment's environment variables as well.

## Pages

| Route | Content |
|---|---|
| `/` | Breaking news banner, top story hero, and six top stories |
| `/articles/[slug]` | The full article plus trending stories, for subscribers |
| `/articles/[slug]/paywall` | Headline, image, opening paragraph and a subscribe prompt, for everyone else |
| `/search` | Keyword search with a topic filter, kept in the URL |

## Project layout

```
src/
  actions/       Server Actions (subscribe, unsubscribe)
  app/           Routes, layouts and metadata
  components/
    articles/    Card, grid, body renderer, trending
    home/        Hero and breaking news banner
    layout/      Site header and footer
    search/      Search form
    subscription/ Subscribe button
  lib/
    api/         API client, article and subscription endpoints
    format.ts    Date and category formatting
    session.ts   Subscription cookie
    site.ts      Site name and description
  proxy.ts       Paywall routing
```

## How it works

- **Caching:** Cache Components are on. Article, category and article-list reads in `src/lib/api/articles.ts` use `"use cache"` with `cacheLife`, so pages prerender as static shells. Breaking news, trending stories, subscription state and search results stream in behind `<Suspense>`.
- **Subscriptions:** `src/actions/subscription.ts` creates or deactivates a subscription through the API and keeps its token in an HTTP-only session cookie.
- **Paywall:** `src/proxy.ts` rewrites `/articles/[slug]` to the paywall route when the cookie is missing. The URL doesn't change, and non-subscribers never receive the full article body.
- **Search:** `src/components/search/search-form.tsx` debounces typing from three characters and also searches on Enter, the Search button or a topic change. It writes the query to the URL, and `src/app/search/page.tsx` filters on the server from those params.
