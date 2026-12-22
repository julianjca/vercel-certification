import type { Metadata } from "next";
import { Suspense } from "react";
import ArticleGrid from "@/components/articles/article-grid";
import BreakingNews, { BreakingNewsSkeleton } from "@/components/home/breaking-news";
import Hero from "@/components/home/hero";
import { getArticles } from "@/lib/api/articles";
import { site } from "@/lib/site";

export const metadata: Metadata = {
  title: { absolute: `${site.name}: Everything shipping on Vercel` },
  description: site.description,
  openGraph: { type: "website", siteName: site.name, title: site.name, description: site.description, url: "/" },
};

export default async function Home() {
  const featured = await getArticles({ featured: "true", limit: "6" });

  return (
    <div className="mx-auto flex w-full max-w-5xl flex-col px-4 pt-6 pb-16">
      <Suspense fallback={<BreakingNewsSkeleton />}>
        <BreakingNews />
      </Suspense>
      <Hero story={featured[0]} />
      <section id="top-stories" className="scroll-mt-20">
        <h2 className="mb-6 text-2xl font-semibold">Top stories</h2>
        <ArticleGrid articles={featured} />
      </section>
    </div>
  );
}
