import type { Article } from "@/lib/api/articles";
import ArticleCard from "./article-card";

type Columns = 3 | 4;

const desktopColumns: Record<Columns, string> = { 3: "lg:grid-cols-3", 4: "lg:grid-cols-4" };

function gridClass(columns: Columns) {
  return `grid grid-cols-1 gap-6 sm:grid-cols-2 ${desktopColumns[columns]}`;
}

export default function ArticleGrid({ articles, columns = 3 }: { articles: Article[]; columns?: Columns }) {
  return (
    <div className={gridClass(columns)}>
      {articles.map((article) => (
        <ArticleCard key={article.id} article={article} />
      ))}
    </div>
  );
}

export function ArticleGridSkeleton({ count, columns = 3 }: { count: number; columns?: Columns }) {
  return (
    <div className={gridClass(columns)}>
      {Array.from({ length: count }, (_, i) => (
        <div key={i} className="h-64 animate-pulse rounded-lg bg-zinc-200 dark:bg-zinc-900" />
      ))}
    </div>
  );
}
