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
      <article className="space-y-10">
        {updated && <p className="text-sm text-slate-600">Last updated: {updated}</p>}
        {sections.map((section) => (
          <section key={section.heading} id={section.id} className="max-w-3xl scroll-mt-28">
            <h2 className="text-2xl font-semibold text-ink">{section.heading}</h2>
            <div className="mt-3 space-y-3 leading-7 text-slate-700 [&_a]:font-semibold [&_a]:text-primary hover:[&_a]:underline [&_ul]:list-disc [&_ul]:space-y-2 [&_ul]:pl-5">
              {section.body}
            </div>
          </section>
        ))}
      </article>
    </ToolLayout>
  );
}
