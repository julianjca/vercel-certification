import type { Metadata } from "next";
import { Suspense } from "react";
import ArticleGrid, { ArticleGridSkeleton } from "@/components/articles/article-grid";
import SearchForm from "@/components/search/search-form";
import { getArticles, getCategories } from "@/lib/api/articles";
import { site } from "@/lib/site";

const description = `Find ${site.name} stories by keyword or topic.`;

export const metadata: Metadata = {
  title: "Search",
  description,
  openGraph: { type: "website", siteName: site.name, title: `Search | ${site.name}`, description, url: "/search" },
};

async function SearchControls() {
  return <SearchForm categories={await getCategories()} />;
}

async function Results({ searchParams }: Pick<PageProps<"/search">, "searchParams">) {
  const { q, category } = await searchParams;
  const query = typeof q === "string" ? q.trim() : "";
  const topic = typeof category === "string" ? category : "";

  // Keyed so every new search swaps back to the skeleton while it loads.
  return (
    <Suspense key={`${query}|${topic}`} fallback={<ArticleGridSkeleton count={3} />}>
      <ResultList query={query} category={topic} />
    </Suspense>
  );
}

async function ResultList({ query, category }: { query: string; category: string }) {
  const searching = Boolean(query || category);
  const articles = await getArticles(
    searching
      ? { limit: "5", ...(query && { search: query }), ...(category && { category }) }
      : { limit: "6" },
  );

  return (
    <section aria-live="polite">
      <h2 className="mb-6 text-lg font-semibold">
        {searching ? `${articles.length} ${articles.length === 1 ? "match" : "matches"}` : "Latest stories"}
      </h2>
      {articles.length === 0 ? (
        <p className="rounded-lg border border-dashed border-zinc-300 p-10 text-center text-zinc-500 dark:border-zinc-700">
          Nothing matched {query ? <>&ldquo;{query}&rdquo;</> : "that topic"}. Try another keyword or topic.
        </p>
      ) : (
        <ArticleGrid articles={articles} />
      )}
    </section>
  );
}

export default function SearchPage({ searchParams }: PageProps<"/search">) {
  return (
    <div className="mx-auto flex w-full max-w-5xl flex-col gap-8 px-4 py-10">
      <h1 className="text-3xl font-semibold tracking-tight">Search the archive</h1>
      <Suspense fallback={<div className="h-11" />}>
        <SearchControls />
      </Suspense>
      <Suspense fallback={<ArticleGridSkeleton count={3} />}>
        <Results searchParams={searchParams} />
      </Suspense>
    </div>
  );
}
