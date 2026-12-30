import {
  ArrowLeftRight,
  Calculator,
  CalendarDays,
  Code2,
  FileText,
  Globe,
  Hash,
  ImageIcon,
  KeyRound,
  Palette,
  QrCode,
  Receipt,
  Search,
  Sparkles,
  Type,
  UserRound,
  Video
} from "lucide-react";
import { getPrimaryCategoryForTool, type ToolCategoryKey } from "@/lib/categories";

const byCategory: Record<ToolCategoryKey, typeof FileText> = {
  "pdf-tools": FileText,
  "image-tools": ImageIcon,
  "ai-tools": Sparkles,
  "developer-tools": Code2,
  calculators: Calculator,
  "security-network-tools": Globe,
  converters: ArrowLeftRight,
  "text-tools": Type,
  "video-tools": Video,
  "productivity-tools": Receipt
};

/** Tools whose own subject is clearer than the icon of their category. */
const bySlug: Record<string, typeof FileText> = {
  "qr-code-generator": QrCode,
  "color-picker-tool": Palette,
  "color-palette-generator": Palette,
  "image-color-picker": Palette,
  "age-calculator": CalendarDays,
  "date-calculator": CalendarDays,
  "date-difference-calculator": CalendarDays,
  "password-generator": KeyRound,
  "password-strength-checker": KeyRound,
  "bcrypt-generator": Hash,
  "sha256-hash-generator": Hash,
  "md5-hash-generator": Hash,
  "hashtag-generator": Hash,
  "instagram-hashtag-generator": Hash,
  "resume-builder": UserRound,
  "seo-title-generator": Search,
  "meta-tag-analyzer": Search,
  "keyword-density-checker": Search
};

export default function ToolGlyph({ slug, className = "h-4 w-4" }: { slug: string; className?: string }) {
  const Icon = bySlug[slug] || byCategory[getPrimaryCategoryForTool({ slug })];
  return <Icon className={className} aria-hidden="true" />;
}
