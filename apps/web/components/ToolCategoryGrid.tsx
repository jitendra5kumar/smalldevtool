import Link from "next/link";
import { getCategories, getToolsByCategory } from "@/lib/tools";

/** Every category with links to all of its tools. */
export default function ToolCategoryGrid() {
  return (
    <div className="grid gap-x-10 gap-y-12 md:grid-cols-2 lg:grid-cols-3">
      {getCategories().map((category) => {
        const tools = getToolsByCategory(category.slug);
        return (
          <section key={category.slug} aria-labelledby={`category-${category.slug}`}>
            <h2 id={`category-${category.slug}`} className="text-xl font-semibold text-ink">
              <Link href={`/category/${category.slug}`} className="hover:text-primary hover:underline">
                {category.title}
              </Link>
              <span className="ml-2 text-base font-normal text-slate-600">{tools.length}</span>
            </h2>
            <p className="mt-1 leading-6 text-slate-600">{category.description}</p>
            <ul className="mt-3 border-t border-slate-200 pt-2">
              {tools.map((tool) => (
                <li key={tool.slug}>
                  <Link href={`/tools/${tool.slug}`} className="block py-1.5 text-ink hover:text-primary hover:underline">
                    {tool.name}
                  </Link>
                </li>
              ))}
            </ul>
          </section>
        );
      })}
    </div>
  );
}
