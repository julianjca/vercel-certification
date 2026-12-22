import { cacheLife } from "next/cache";
import { request } from "./client";

export type ContentBlock =
  | { type: "paragraph" | "blockquote"; text: string }
  | { type: "heading"; level: 2 | 3; text: string }
  | { type: "unordered-list" | "ordered-list"; items: string[] }
  | { type: "image"; src: string; alt: string; caption?: string };

export type Article = {
  id: string;
  title: string;
  slug: string;
  excerpt: string;
  content: ContentBlock[];
  category: string;
  author: { name: string; avatar: string };
  image: string;
  publishedAt: string;
  featured: boolean;
  tags: string[];
};

export type BreakingNews = {
  id: string;
  headline: string;
  summary: string;
  articleId: string;
  category: string;
  publishedAt: string;
  urgent: boolean;
};

export type Category = { slug: string; name: string; articleCount: number };

export async function getArticles(query: Record<string, string>) {
  "use cache";
  cacheLife("hours");
  return (await request<Article[]>(`/articles?${new URLSearchParams(query)}`)) ?? [];
}

export async function getArticle(slugOrId: string) {
  "use cache";
  cacheLife("hours");
  return request<Article>(`/articles/${encodeURIComponent(slugOrId)}`);
}

export async function getCategories() {
  "use cache";
  cacheLife("days");
  return (await request<Category[]>("/categories")) ?? [];
}

// Uncached on purpose: both endpoints change between requests and stream in behind Suspense.
export async function getBreakingNews() {
  return request<BreakingNews>("/breaking-news");
}

export async function getTrending(excludeId: string) {
  return (await request<Article[]>(`/articles/trending?exclude=${excludeId}`)) ?? [];
}
