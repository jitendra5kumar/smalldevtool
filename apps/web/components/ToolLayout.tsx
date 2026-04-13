import Link from "next/link";
import { ReactNode } from "react";
import { ChevronRight } from "lucide-react";

type Crumb = {
  label: string;
  href?: string;
};

type Props = {
  title: string;
  description: string;
  badge?: string;
  breadcrumbs: Crumb[];
  children: ReactNode;
};

export default function ToolLayout({ title, description, badge, breadcrumbs, children }: Props) {
  return (
    <main className="space-y-8">
      <nav aria-label="Breadcrumb" className="flex flex-wrap items-center gap-2 text-sm text-slate-500">
        {breadcrumbs.map((crumb, index) => (
          <span key={`${crumb.label}-${index}`} className="inline-flex items-center gap-2">
            {index > 0 && <ChevronRight className="h-4 w-4" />}
            {crumb.href ? (
              <Link href={crumb.href} className="font-medium hover:text-primary">
                {crumb.label}
              </Link>
            ) : (
              <span className="font-medium text-slate-900">{crumb.label}</span>
            )}
          </span>
        ))}
      </nav>

      <section className="relative overflow-hidden rounded-2xl border border-slate-200 bg-hero-gradient p-8 shadow-soft">
        <div className="absolute -right-20 -top-20 h-52 w-52 rounded-full bg-secondary/20 blur-3xl" />
        <div className="absolute -bottom-24 -left-20 h-52 w-52 rounded-full bg-primary/20 blur-3xl" />
        <div className="relative">
          {badge && (
            <span className="inline-flex rounded-full border border-primary/20 bg-white/80 px-3 py-1 text-xs font-semibold uppercase tracking-wide text-primary">
              {badge}
            </span>
          )}
          <h1 className="mt-3 text-3xl font-semibold tracking-tight text-slate-900 sm:text-4xl">{title}</h1>
          <p className="mt-3 max-w-3xl text-slate-600">{description}</p>
        </div>
      </section>

      {children}
    </main>
  );
}
