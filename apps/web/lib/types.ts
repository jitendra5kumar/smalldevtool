export type ToolInputField = {
  name: string;
  label: string;
  type: "text" | "number" | "textarea" | "select" | "file" | "date";
  required: boolean;
  options?: string[];
  accept?: string;
  multiple?: boolean;
  placeholder?: string;
};

export type ToolConfig = {
  name: string;
  slug: string;
  description: string;
  category: string;
  inputFields: ToolInputField[];
  processorKey: string;
  seo?: {
    metaTitle?: string;
    metaDescription?: string;
    primaryKeyword?: string;
    secondaryKeywords?: string[];
    h1?: string;
    intro?: string;
    howTo?: {
      title: string;
      steps: Array<{
        title: string;
        description: string;
        bullets?: string[];
      }>;
    };
    features?: {
      title: string;
      items: Array<{
        title: string;
        description: string;
      }>;
    };
    useCases?: {
      title: string;
      items: Array<{
        title: string;
        description: string;
        bullets?: string[];
      }>;
    };
    comparison?: {
      title: string;
      paragraphs: string[];
    };
    faqs?: Array<{
      question: string;
      answer: string;
    }>;
    closing?: {
      title: string;
      paragraphs: string[];
    };
    schemaFeatures?: string[];
    /** Real input and output of the tool. */
    example?: { input: string; output: string; note?: string };
    limits?: string[];
    troubleshooting?: Array<{ problem: string; fix: string }>;
    /** Slugs of the tools that fit best next to this one. */
    related?: string[];
  };
};

export type ToolResponse = {
  tool: string;
  result: unknown;
  cached?: boolean;
};
