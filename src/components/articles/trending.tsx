import { getArticle, getTrending } from "@/lib/api/articles";
import ArticleGrid from "./article-grid";

export default async function Trending({ slug }: { slug: Promise<string> }) {
  const current = await getArticle(await slug);
  const articles = await getTrending(current?.id ?? "");
  if (articles.length === 0) return null;

  return <ArticleGrid articles={articles} columns={4} />;
}
