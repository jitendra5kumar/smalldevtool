"use client";

import type { Dispatch, SetStateAction } from "react";
import type { ToolConfig } from "@/lib/types";

type FileField = ToolConfig["inputFields"][number];

/** Native select: works with the keyboard, screen readers and the picker of each phone. */
export default function CustomSelect({
  field,
  fields,
  formState,
  setFormState
}: {
  field: FileField;
  fields: FileField[];
  formState: Record<string, string>;
  setFormState: Dispatch<SetStateAction<Record<string, string>>>;
}) {
  const groups = Object.entries(field.optionGroups || {});
  const leader = field.sameGroupAs ? formState[field.sameGroupAs] : "";
  const visibleGroups = leader ? groups.filter(([, options]) => options.includes(leader)) : groups;

  function change(value: string) {
    setFormState((prev) => {
      const next = { ...prev, [field.name]: value };
      // A select that follows this one cannot keep an option from another group.
      for (const follower of fields.filter((item) => item.sameGroupAs === field.name)) {
        const options = groups.find(([, members]) => members.includes(value))?.[1] || [];
        if (!options.includes(next[follower.name])) next[follower.name] = options.find((option) => option !== value) || "";
      }
      return next;
    });
  }

  return (
    <select className="tool-select" required={field.required} value={formState[field.name] || ""} onChange={(event) => change(event.target.value)}>
      {!field.defaultValue && (
        <option value="" disabled={field.required}>
          {field.required ? "Select an option" : "Default"}
        </option>
      )}
      {(field.options || []).map((option) => (
        <option key={option} value={option}>
          {option}
        </option>
      ))}
      {visibleGroups.map(([group, options]) => (
        <optgroup key={group} label={group}>
          {options.map((option) => (
            <option key={option} value={option}>
              {option}
            </option>
          ))}
        </optgroup>
      ))}
    </select>
  );
}
