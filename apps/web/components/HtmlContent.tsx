"use client";

import { useEffect, useState } from "react";

interface HtmlContentProps {
  html: string;
}

export default function HtmlContent({ html }: HtmlContentProps) {
  const [sanitizedHtml, setSanitizedHtml] = useState("");

  useEffect(() => {
    // DOMPurify is only loaded and used on the client side
    import("dompurify").then((DOMPurifyModule) => {
      const DOMPurify = DOMPurifyModule.default;
      const clean = DOMPurify.sanitize(html, {
        ALLOWED_TAGS: [
          "h1", "h2", "h3", "h4", "h5", "h6",
          "p", "br", "strong", "b", "em", "i", "u",
          "ol", "ul", "li", "blockquote", "pre", "code",
          "a", "img", "table", "thead", "tbody", "tr", "th", "td",
          "div", "span", "hr", "sub", "sup"
        ],
        ALLOWED_ATTR: ["href", "title", "alt", "src", "width", "height", "target", "rel"]
      });
      setSanitizedHtml(clean);
    });
  }, [html]);

  return (
    <div 
      className="prose-html"
      dangerouslySetInnerHTML={{ __html: sanitizedHtml }}
    />
  );
}
