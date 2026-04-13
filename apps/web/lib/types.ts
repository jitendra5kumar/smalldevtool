export type ToolInputField = {
  name: string;
  label: string;
  type: "text" | "number" | "textarea" | "select" | "file" | "date";
  required: boolean;
  options?: string[];
  accept?: string;
};

export type ToolConfig = {
  name: string;
  slug: string;
  description: string;
  category: string;
  inputFields: ToolInputField[];
  processorKey: string;
};

export type ToolResponse = {
  tool: string;
  result: unknown;
  cached?: boolean;
};
