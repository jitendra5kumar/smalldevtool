"use client";

import { ArrowUp, Plus, X } from "lucide-react";
import { useState } from "react";
import { emptyEntry, emptyResume, type Resume, type ResumeEntry } from "@/lib/resume";
import { useDraft } from "@/lib/useDraft";
import PdfResult from "./PdfResult";

type TextKey = Exclude<keyof Resume, "experience" | "education" | "paper">;

const sections = [
  { key: "experience", name: "Experience", item: "job", title: "Job title", place: "Company and place", details: "What you did, one point per line" },
  { key: "education", name: "Education", item: "education", title: "Degree or course", place: "School and place", details: "Details, one point per line (optional)" }
] as const;

export default function ResumeBuilder() {
  const [resume, setResume, clear] = useDraft<Resume>("sdt:resume", () => emptyResume);
  const [error, setError] = useState("");
  const [busy, setBusy] = useState(false);
  const [pdf, setPdf] = useState<Uint8Array | null>(null);

  const change = (patch: Partial<Resume>) => {
    setPdf(null);
    setError("");
    setResume((previous) => ({ ...previous, ...patch }));
  };
  const field = (key: TextKey, label: string, options: { type?: string; autoComplete?: string; placeholder?: string } = {}) => (
    <label className="tool-label">
      {label}
      <input className="tool-input" {...options} value={resume[key]} onChange={(event) => change({ [key]: event.target.value })} />
    </label>
  );
  const area = (key: TextKey, label: string, placeholder?: string) => (
    <label className="tool-label">
      {label}
      <textarea className="tool-textarea !min-h-24" rows={3} placeholder={placeholder} value={resume[key]} onChange={(event) => change({ [key]: event.target.value })} />
    </label>
  );

  async function create() {
    if (!resume.name.trim()) {
      setError("Enter your name first.");
      return;
    }
    setError("");
    setBusy(true);
    try {
      const { resumePdf } = await import("@/lib/documentPdf");
      setPdf(await resumePdf(resume));
    } catch {
      setError("The PDF could not be created. Please try again.");
    } finally {
      setBusy(false);
    }
  }

  return (
    <div className="space-y-6">
      <div className="grid gap-4 sm:grid-cols-2">
        {field("name", "Full name", { autoComplete: "name" })}
        {field("headline", "Job title or headline", { placeholder: "Frontend developer" })}
        {field("email", "Email", { type: "email", autoComplete: "email" })}
        {field("phone", "Phone", { type: "tel", autoComplete: "tel" })}
        {field("location", "City and country")}
        {field("links", "Website or LinkedIn")}
      </div>
      {area("summary", "Summary", "Two or three sentences about your work and strengths")}

      {sections.map((section) => {
        const entries = resume[section.key];
        const update = (next: ResumeEntry[]) => change({ [section.key]: next });
        return (
          <fieldset key={section.key} className="space-y-4">
            <legend className="mb-2 text-lg font-semibold text-ink">{section.name}</legend>
            {entries.map((entry, index) => {
              const input = (key: keyof ResumeEntry, label: string, placeholder?: string) => (
                <label className="tool-label">
                  {label}
                  <input
                    className="tool-input"
                    placeholder={placeholder}
                    value={entry[key]}
                    onChange={(event) => update(entries.map((item, position) => (position === index ? { ...item, [key]: event.target.value } : item)))}
                  />
                </label>
              );
              return (
                <div key={index} className="space-y-3 border-b border-slate-200 pb-5">
                  <div className="grid gap-3 sm:grid-cols-3">
                    {input("title", section.title)}
                    {input("place", section.place)}
                    {input("dates", "Dates", "Jan 2022 - today")}
                  </div>
                  <label className="tool-label">
                    {section.details}
                    <textarea
                      className="tool-textarea !min-h-24"
                      rows={3}
                      value={entry.details}
                      onChange={(event) => update(entries.map((item, position) => (position === index ? { ...item, details: event.target.value } : item)))}
                    />
                  </label>
                  {entries.length > 1 && (
                    <div className="flex flex-wrap gap-2">
                      {index > 0 && (
                        <button
                          type="button"
                          className="btn-secondary"
                          onClick={() => {
                            const next = [...entries];
                            [next[index - 1], next[index]] = [next[index], next[index - 1]];
                            update(next);
                          }}
                        >
                          <ArrowUp className="h-4 w-4" aria-hidden="true" />
                          Move up
                        </button>
                      )}
                      <button type="button" className="btn-secondary" onClick={() => update(entries.filter((_, position) => position !== index))}>
                        <X className="h-4 w-4" aria-hidden="true" />
                        Remove
                      </button>
                    </div>
                  )}
                </div>
              );
            })}
            <button type="button" className="btn-secondary" onClick={() => update([...entries, emptyEntry])}>
              <Plus className="h-4 w-4" aria-hidden="true" />
              Add {section.item}
            </button>
          </fieldset>
        );
      })}

      {area("skills", "Skills", "TypeScript, React, testing")}
      <div className="grid gap-4 sm:grid-cols-2">
        {field("extraTitle", "Heading of an extra section")}
        <label className="tool-label">
          Paper size
          <select className="tool-select" value={resume.paper} onChange={(event) => change({ paper: event.target.value as Resume["paper"] })}>
            <option>A4</option>
            <option>Letter</option>
          </select>
        </label>
      </div>
      {area("extra", "Text of the extra section, one point per line")}

      {error && <p role="alert" className="rounded-lg border border-red-200 bg-red-50 p-3 text-sm text-red-700">{error}</p>}
      <div className="flex flex-wrap gap-3">
        <button type="button" className="btn-primary" disabled={busy} onClick={() => void create()}>
          {busy ? "Working…" : "Create resume"}
        </button>
        <button
          type="button"
          className="btn-secondary"
          onClick={() => {
            if (!window.confirm("Clear everything in this resume?")) return;
            clear();
            setPdf(null);
            setError("");
          }}
        >
          Clear form
        </button>
      </div>
      {pdf && <PdfResult bytes={pdf} fileName={`${resume.name.trim().replace(/[^\p{L}\p{N}_-]+/gu, "-")}-resume.pdf`} />}
      <p className="text-sm text-slate-600">Your entries are kept in this browser for next time. Use Clear form on a shared computer.</p>
    </div>
  );
}
