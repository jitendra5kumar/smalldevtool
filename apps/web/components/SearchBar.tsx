"use client";

import { useEffect, useState } from "react";
import { Search } from "lucide-react";

type Props = {
  value: string;
  onChange: (value: string) => void;
  placeholder?: string;
};

export default function SearchBar({ value, onChange, placeholder = "Search tools, categories, and use-cases" }: Props) {
  const [localValue, setLocalValue] = useState(value);

  useEffect(() => {
    setLocalValue(value);
  }, [value]);

  function handleValue(next: string) {
    setLocalValue(next);

    try {
      onChange(next);
    } catch {
      // Keep local typing responsive even if parent update fails.
    }
  }

  return (
<label className="relative block w-full">
  <Search
    size={18}
    className="absolute left-4 top-1/2 mt-1 -translate-y-1/2 text-slate-400 pointer-events-none transition-colors duration-200"
  />

  <input
    type="text"
    autoComplete="off"
    value={localValue}
    onChange={(event) => handleValue(event.target.value)}
    placeholder={placeholder}
    className="tool-input w-full py-4 pl-12 pr-4 text-[15px] font-medium text-slate-800 outline-none"
    style={{paddingLeft:"40px"}}
  />
</label>
  );
}
