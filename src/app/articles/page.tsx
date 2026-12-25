//src/app/articles/page.tsx

import Link from "next/link";
import { getArticles, type Article } from "@/lib/api";

export const dynamic = "force-dynamic";

type ArticleListPageProps = {
  searchParams: Promise<{ page?: string }>;
};

export default async function ArticlePage({
  searchParams,
}: ArticleListPageProps) {
  const { page } = await searchParams;
  const currentPage = Math.max(1, Number(page) || 1);
  const pageSize = 6;

  const { articles, pagination } = await getArticles(
    currentPage,
    pageSize
  );

  return (
    <main className="max-w-6xl mx-auto px-4 py-8">
      <h1 className="text-3xl font-bold mb-8 text-center">
        Articole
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
              className="group block border rounded-2xl overflow-hidden shadow-md hover:shadow-xl transition-shadow duration-300 bg-white"
            >
              {article.cover && (
                <img
                  src={article.cover}
                  alt={article.title}
                  className="w-full h-48 object-cover"
                />
              )}

              <div className="p-4">
                <h2 className="text-xl font-semibold text-gray-900 group-hover:text-blue-600 mb-2">
                  {article.title}
                </h2>

                {article.excerpt && (
                  <p className="text-gray-600 text-sm mb-3">
                    {article.excerpt}
                  </p>
                )}

                {article.categories.length > 0 && (
                  <div className="flex flex-wrap gap-2 mt-3">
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

function PaginationControls({
  currentPage,
  totalPages,
}: {
  currentPage: number;
  totalPages: number;
}) {
  return (
    <div className="mt-8 flex justify-center gap-4">
      {currentPage > 1 && (
        <Link
          href={`/articles?page=${currentPage - 1}`}
          className="px-4 py-2 border rounded hover:bg-gray-100"
        >
          « Anterior
        </Link>
      )}

      <span className="px-4 py-2 border rounded bg-blue-100 font-semibold">
        Pagina {currentPage} din {totalPages}
      </span>

      {currentPage < totalPages && (
        <Link
          href={`/articles?page=${currentPage + 1}`}
          className="px-4 py-2 border rounded hover:bg-gray-100"
        >
          Următor →
        </Link>
      )}
    </div>
  );
}