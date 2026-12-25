import type { ReactNode } from "react";
import JsonLd from "@/components/JsonLd";
import ToolLayout from "@/components/ToolLayout";
import { breadcrumbSchema } from "@/lib/seo";

type Props = {
  title: string;
  description: string;
  path: string;
  crumb: string;
  updated?: string;
  sections: Array<{ id?: string; heading: string; body: ReactNode }>;
};

/** Layout shared by the About, Contact and legal pages. */
export default function TextPage({ title, description, path, crumb, updated, sections }: Props) {
  return (
    <ToolLayout title={title} description={description} breadcrumbs={[{ label: "Home", href: "/" }, { label: crumb }]}>
      <JsonLd
        data={breadcrumbSchema([
          { name: "Home", path: "/" },
          { name: crumb, path }
        ])}
      />
      <article className="space-y-8 rounded-xl border border-slate-200 bg-white p-6 shadow-soft sm:p-8">
        {updated && <p className="text-sm text-slate-500">Last updated: {updated}</p>}
        {sections.map((section) => (
          <section key={section.heading} id={section.id} className="max-w-3xl scroll-mt-28">
            <h2 className="text-xl font-semibold text-slate-900">{section.heading}</h2>
            <div className="mt-3 space-y-3 text-sm leading-6 text-slate-600 [&_a]:font-semibold [&_a]:text-primary hover:[&_a]:underline [&_ul]:list-disc [&_ul]:space-y-2 [&_ul]:pl-5">
              {section.body}
            </div>
          </section>
        ))}
      </article>
    </ToolLayout>
  );
}
