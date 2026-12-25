import Link from "next/link";
import { getCategories } from "@/lib/api";

export default async function CategoryNavigation() {
  const categories = await getCategories();

  return (
    <nav className="border-b border-gray-200 bg-white">
      <div className="max-w-6xl mx-auto px-4 py-3">
        <div className="flex items-center gap-6 overflow-x-auto whitespace-nowrap">
          <Link
            href="/"
            className="text-sm font-semibold text-gray-800 hover:text-blue-600"
          >
            All Articles
          </Link>

          {categories.map((category) => (
            <Link
              key={category.documentId}
              href={`/category/${category.slug}`}
              className="text-sm font-medium text-gray-600 hover:text-blue-600 transition-colors"
            >
              {category.name}
            </Link>
          ))}
        </div>
      </div>
    </nav>
  );
}