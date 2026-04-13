"use client";

import { useState } from "react";
import { ChevronDown } from "lucide-react";
import type { Dispatch, SetStateAction } from "react";
import type { ToolConfig } from "@/lib/types";

type FileField = ToolConfig["inputFields"][number];

export default function CustomSelect({
  field,
  formState,
  setFormState
}: {
  field: FileField;
  formState: Record<string, string>;
  setFormState: Dispatch<SetStateAction<Record<string, string>>>;
}) {
  const [open, setOpen] = useState(false);

  const options = field.options || [];

  return (
    <div className="custom-select relative">
      <div
        className="select-box tool-select cursor-pointer flex items-center justify-between"
        onClick={() => setOpen(!open)}
        role="button"
        tabIndex={0}
        aria-haspopup="listbox"
        aria-expanded={open}
        onKeyDown={(e) => {
          if (e.key === "Enter" || e.key === " ") {
            e.preventDefault();
            setOpen(!open);
          }
        }}
      >
        <span>{formState[field.name] || "Select an option"}</span>
        <ChevronDown className={`ml-2 h-4 w-4 transition-transform transform ${open ? "rotate-180" : "rotate-0"}`} aria-hidden="true" />
      </div>

      {open && (
        <div className="options absolute z-50 mt-1 max-h-64 w-full overflow-auto rounded-md border border-slate-200 bg-white shadow-lg">
          {options.map((option) => (
            <div
              key={option}
              className="option cursor-pointer px-3 py-2 text-sm hover:bg-slate-100"
              onClick={() => {
                setFormState((prev) => ({
                  ...prev,
                  [field.name]: option
                }));
                setOpen(false);
              }}
            >
              {option}
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
