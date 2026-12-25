import {
  ArrowLeftRight,
  BrainCircuit,
  Code2,
  FileText,
  ImageIcon,
  ScanSearch,
  Type,
  Video
} from "lucide-react";
import type { ToolCategoryKey } from "@/lib/categories";

type Props = {
  slug: string;
  category?: ToolCategoryKey | string;
  className?: string;
};

export default function ToolGlyph({ slug, category, className = "h-4 w-4" }: Props) {
  const source = `${slug} ${category || ""}`.toLowerCase();

  if (source.includes("pdf")) return <FileText className={className} />;
  if (source.includes("image") || source.includes("jpg") || source.includes("png")) return <ImageIcon className={className} />;
  if (source.includes("youtube") || source.includes("video")) return <Video className={className} />;
  if (source.includes("converter") || source.includes("-to-") || source.includes("base64")) return <ArrowLeftRight className={className} />;
  if (source.includes("developer")) return <Code2 className={className} />;
  if (source.includes("text") || source.includes("word") || source.includes("seo")) return <Type className={className} />;
  if (source.includes("ai") || source.includes("generator")) return <BrainCircuit className={className} />;

  return <ScanSearch className={className} />;
}
