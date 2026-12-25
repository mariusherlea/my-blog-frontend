
import Link from "next/link";
import { notFound } from "next/navigation";
import {
  getCategories,
  getArticlesByCategory,
  type Article,
  type Category,
} from "@/lib/api";

type CategoryPageProps = {
  params: Promise<{ slug: string }>;
  searchParams: Promise<{ page?: string }>;
};

export const dynamic = "force-dynamic";

export default async function CategoryPage({
  params,
  searchParams,
}: CategoryPageProps) {
  const { slug } = await params;
  const { page } = await searchParams;

  const currentPage = Math.max(1, Number(page) || 1);
  const pageSize = 6;

  const categories = await getCategories();
  const category = categories.find((item) => item.slug === slug);

  if (!category) notFound();

  const { articles, pagination } = await getArticlesByCategory(
    slug,
    currentPage,
    pageSize
  );

  return (
    <main className="max-w-6xl mx-auto px-4 py-8">
      <div className="mb-10 text-center">
        <h1 className="text-3xl font-bold mb-3">{category.name}</h1>

        {category.description && (
          <p className="text-gray-500 max-w-2xl mx-auto">
            {category.description}
          </p>
        )}
      </div>

      {articles.length === 0 ? (
        <p className="text-center text-gray-500 py-12">
          Nu există încă articole în această categorie.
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

                <div className="flex flex-wrap gap-2">
                  {article.categories.map((item: Category) => (
                    <span
                      key={item.documentId}
                      className="text-xs px-2 py-1 rounded-full bg-blue-100 text-blue-700"
                    >
                      {item.name}
                    </span>
                  ))}
                </div>
              </div>
            </Link>
          ))}
        </div>
      )}

      {articles.length > 0 && (
        <div className="mt-8 flex justify-center items-center gap-4">
          {currentPage > 1 && (
            <Link
              href={`/category/${slug}?page=${currentPage - 1}`}
              className="px-4 py-2 border rounded hover:bg-gray-100"
            >
              « Anterior
            </Link>
          )}

          <span className="px-4 py-2 border rounded">
            Pagina {pagination.page} din {pagination.pageCount}
          </span>

          {currentPage < pagination.pageCount && (
            <Link
              href={`/category/${slug}?page=${currentPage + 1}`}
              className="px-4 py-2 border rounded hover:bg-gray-100"
            >
              Următor →
            </Link>
          )}
        </div>
      )}
    </main>
  );
}
