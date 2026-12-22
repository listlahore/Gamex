"use client";

import { useRef, useState } from "react";
import { getStockStatus, isStockLine, STOCK_OPTIONS } from "@/lib/gamex-commerce";

function normalizeSpecifications(value: string): string {
  return value
    .replace(/\r\n?/g, "\n")
    .replace(/\u00a0/g, " ")
    .split("\n")
    .map((line) => line.replace(/[^\S\n]+/g, " ").trim())
    .filter(Boolean)
    .join("\n");
}

type SpecificationsTextareaProps = {
  id: string;
  name: string;
  required?: boolean;
  rows?: number;
  placeholder?: string;
  className?: string;
  defaultValue?: string;
};

export function SpecificationsTextarea({
  id,
  name,
  required = false,
  rows = 7,
  placeholder,
  className,
  defaultValue = "",
}: SpecificationsTextareaProps) {
  const textareaRef = useRef<HTMLTextAreaElement>(null);

  const [value, setValue] = useState(() =>
    normalizeSpecifications(defaultValue)
  );

  return (
    <>
    <textarea
      ref={textareaRef}
      id={id}
      name={name}
      required={required}
      rows={rows}
      placeholder={placeholder}
      className={className}
      value={value}
      style={{
        lineHeight: "1.5",
        letterSpacing: "normal",
        wordSpacing: "normal",
        textTransform: "none",
      }}
      onChange={(event) => setValue(event.currentTarget.value)}
      onBlur={() => setValue((current) => normalizeSpecifications(current))}
      onPaste={(event) => {
        const pasted = event.clipboardData.getData("text/plain");

        if (!pasted) return;

        event.preventDefault();

        const textarea = event.currentTarget;
        const start = textarea.selectionStart;
        const end = textarea.selectionEnd;
        const prefix = textarea.value.slice(0, start);
        const suffix = textarea.value.slice(end);

        const nextValue = normalizeSpecifications(
          prefix + pasted + suffix
        );

        const nextCaret = Math.min(
          normalizeSpecifications(prefix + pasted).length,
          nextValue.length
        );

        setValue(nextValue);

        requestAnimationFrame(() => {
          const current = textareaRef.current;

          if (current && document.activeElement === current) {
            current.setSelectionRange(nextCaret, nextCaret);
          }
        });
      }}
    />
    <div className="mt-3 space-y-1">
      <label htmlFor={`${id}-availability`} className="block text-xs font-semibold text-slate-500">Stock availability (optional)</label>
      <select
        id={`${id}-availability`}
        className="w-full rounded-lg border border-slate-300 bg-white px-3 py-2 text-sm text-slate-900"
        value={getStockStatus(value.split("\n")) ?? ""}
        onChange={(event) => {
          const stock = event.currentTarget.value;
          setValue((current) => {
            const lines = current.split("\n").filter((line) => !isStockLine(line));
            if (stock) lines.push(`Availability: ${stock}`);
            return normalizeSpecifications(lines.join("\n"));
          });
        }}
      >
        <option value="">Not confirmed — ask GameX</option>
        {Object.keys(STOCK_OPTIONS).map((status) => <option key={status} value={status}>{status}</option>)}
      </select>
      <p className="text-xs text-slate-500">Update this when stock changes. Only confirmed availability goes to Google. For a verified brand, add one line in Specifications, for example <code>Brand: MSI</code>.</p>
    </div>
    </>
  );
}
