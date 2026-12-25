"use client";

import ResultPanel from "./ResultPanel";

type Props = {
  slug: string;
  value: string;
};

export default function ResultBox({ slug, value }: Props) {
  return <ResultPanel slug={slug} value={value} />;
}
