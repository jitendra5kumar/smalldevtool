export type ToolInputField = {
  name: string;
  label: string;
  type: "text" | "number" | "textarea" | "select" | "file" | "date";
  required: boolean;
  options?: string[];
  accept?: string;
  multiple?: boolean;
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
  };
};

export type ToolResponse = {
  tool: string;
  result: unknown;
  cached?: boolean;
};
