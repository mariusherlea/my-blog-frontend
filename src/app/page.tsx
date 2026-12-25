// src/app/page.tsx

import { getArticles, type Article } from "@/lib/api";
import Link from "next/link";
import PaginationControls from "@/app/components/PaginationControls";

export const dynamic = "force-dynamic";

export default async function ArticlesPage(props: {
  searchParams: Promise<{ page?: string }>;
}) {
  const searchParams = await props.searchParams;
  const currentPage = Math.max(1, Number(searchParams?.page) || 1);
  const pageSize = 6;

  const { articles, pagination } = await getArticles(
    currentPage,
    pageSize
  );

  return (
    <main className="max-w-6xl mx-auto px-4 py-8">
      <h1 className="text-3xl font-bold mb-8 text-center">
        All articles
      </h1>

      {articles.length === 0 ? (
        <p className="text-center text-gray-500 py-12">
          Nu există încă articole publicate.
        </p>
      ) : (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
          {articles.map((article: Article) => (
            <Link
              key={article.documentId}
              href={`/articles/${article.slug}`}
              className="group block border rounded-2xl overflow-hidden shadow-md hover:shadow-xl transition-shadow duration-300 bg-blue-400"
            >
              {article.cover && (
                <img
                  src={article.cover}
                  alt={article.title}
                  className="w-full h-48 object-cover group-hover:scale-105 transition-transform duration-300"
                />
              )}

              <div className="p-4 flex flex-col justify-between h-full">
                <div>
                  <h2 className="text-xl font-semibold group-hover:text-blue-600 transition-colors duration-200 mb-2">
                    {article.title}
                  </h2>

                  {article.excerpt && (
                    <p className="text-gray-600 text-sm mb-3">
                      {article.excerpt}
                    </p>
                  )}

                  {article.categories.length > 0 && (
                    <div className="flex flex-wrap gap-2 mt-3 mb-4">
                      {article.categories.map((category) => (
                        <span
                          key={category.documentId}
                          className="text-xs px-3 py-1 rounded-full bg-blue-100 text-blue-700 font-medium"
                        >
                          {category.name}
                        </span>
                      ))}
                    </div>
                  )}
                </div>

                <div className="mt-auto flex justify-between items-center">
                  <p className="text-xs text-yellow-500">
                    {new Date(article.publishedAt).toLocaleDateString(
                      "ro-RO",
                      {
                        day: "2-digit",
                        month: "long",
                        year: "numeric",
                      }
                    )}
                  </p>

                  <span className="text-sm text-blue-600 font-medium">
                    Read more →
                  </span>
                </div>
              </div>
            </Link>
          ))}
        </div>
      )}

      {pagination.pageCount > 1 && (
        <PaginationControls
          currentPage={pagination.page}
          totalPages={pagination.pageCount}
        />
      )}
    </main>
  );
}
