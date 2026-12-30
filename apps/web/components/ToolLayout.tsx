import Link from "next/link";
import type { ReactNode } from "react";
import { ChevronRight } from "lucide-react";

type Crumb = { label: string; href?: string };

type Props = {
  title: string;
  description: string;
  breadcrumbs: Crumb[];
  /** Shown to the right of the title, for example the favourite button. */
  action?: ReactNode;
  children: ReactNode;
};

export default function ToolLayout({ title, description, breadcrumbs, action, children }: Props) {
  return (
    <main className="space-y-10 pt-6">
      <div>
        <nav aria-label="Breadcrumb">
          <ol className="flex flex-wrap items-center gap-1.5 text-sm text-slate-600">
            {breadcrumbs.map((crumb, index) => (
              <li key={crumb.label} className="inline-flex items-center gap-1.5">
                {index > 0 && <ChevronRight className="h-3.5 w-3.5 text-slate-400" aria-hidden="true" />}
                {crumb.href ? (
                  <Link href={crumb.href} className="hover:text-primary hover:underline">
                    {crumb.label}
                  </Link>
                ) : (
                  <span aria-current="page" className="text-ink">
                    {crumb.label}
                  </span>
                )}
              </li>
            ))}
          </ol>
        </nav>
        <div className="mt-5 flex flex-col items-start justify-between gap-4 sm:flex-row">
          <div>
            <h1 className="max-w-3xl text-3xl font-bold text-ink sm:text-4xl">{title}</h1>
            <p className="mt-3 max-w-3xl leading-7 text-slate-600">{description}</p>
          </div>
          {action && <div className="shrink-0">{action}</div>}
        </div>
      </div>

      {children}
    </main>
  );
}
