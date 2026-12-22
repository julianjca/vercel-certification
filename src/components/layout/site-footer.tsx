import { cacheLife } from "next/cache";
import { site } from "@/lib/site";

export default async function SiteFooter() {
  "use cache";
  cacheLife("days");

  return (
    <footer className="border-t border-zinc-200 dark:border-zinc-800">
      <p className="mx-auto w-full max-w-5xl px-4 py-6 text-sm text-zinc-500 dark:text-zinc-400">
        © {new Date().getFullYear()} {site.name}. An independent demo publication built with Next.js.
      </p>
    </footer>
  );
}
