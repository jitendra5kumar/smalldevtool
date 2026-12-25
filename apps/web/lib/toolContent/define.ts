import type { ToolConfig } from "../types";

export type ToolSeo = NonNullable<ToolConfig["seo"]>;
type Pair = [heading: string, text: string];

export type ToolContent = {
  /** Page <title>, up to 60 characters. */
  title: string;
  /** Meta description, up to 160 characters. */
  description: string;
  h1: string;
  intro: string;
  keyword: string;
  keywords: string[];
  howTo: string;
  steps: Pair[];
  example?: { input: string; output: string; note?: string };
  uses: Pair[];
  limits: string[];
  fixes: Pair[];
  faqs: Pair[];
  related: string[];
};

/** Short form for hand-written tool copy. Everything stated here must match what the tool really does. */
export function defineContent(content: ToolContent): ToolSeo {
  const items = (pairs: Pair[]) => pairs.map(([title, description]) => ({ title, description }));
  return {
    metaTitle: content.title,
    metaDescription: content.description,
    primaryKeyword: content.keyword,
    secondaryKeywords: content.keywords,
    h1: content.h1,
    intro: content.intro,
    howTo: { title: content.howTo, steps: items(content.steps) },
    example: content.example,
    useCases: { title: "When this is useful", items: items(content.uses) },
    limits: content.limits,
    troubleshooting: content.fixes.map(([problem, fix]) => ({ problem, fix })),
    faqs: content.faqs.map(([question, answer]) => ({ question, answer })),
    related: content.related
  };
}
