"use client";

import type { Dispatch, SetStateAction } from "react";
import type { ToolConfig } from "@/lib/types";

type FileField = ToolConfig["inputFields"][number];

/** Native select: works with the keyboard, screen readers and the picker of each phone. */
export default function CustomSelect({
  field,
  formState,
  setFormState
}: {
  field: FileField;
  formState: Record<string, string>;
  setFormState: Dispatch<SetStateAction<Record<string, string>>>;
}) {
  return (
    <select
      className="tool-select"
      required={field.required}
      value={formState[field.name] || ""}
      onChange={(event) => {
        const { value } = event.target;
        setFormState((prev) => ({ ...prev, [field.name]: value }));
      }}
    >
      <option value="" disabled={field.required}>
        {field.required ? "Select an option" : "Default"}
      </option>
      {(field.options || []).map((option) => (
        <option key={option} value={option}>
          {option}
        </option>
      ))}
    </select>
  );
}
