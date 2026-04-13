"use client";

import ResultPanel from "./ResultPanel";

type Props = {
  title?: string;
  value: string;
};

export default function ResultBox({ title, value }: Props) {
  return <ResultPanel title={title} value={value} />;
}
