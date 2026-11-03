import { useState } from "react";
import type { Language } from "../../types";

const options = [
  { value: "th", code: "TH", label: "ภาษาไทย", lang: "th" },
  { value: "en", code: "ENG", label: "English", lang: "en" },
  { value: "zh", code: "中文", label: "简体中文", lang: "zh-Hans" },
] as const;

export default function LanguageNavigation({
  compact = false,
}: {
  compact?: boolean;
}) {
  const [preview, setPreview] = useState<Language>("th");
  const selected = options.find((option) => option.value === preview)!;
  return (
    <div
      className={
        compact ? "menu-languages" : "language-nav-body px-8 pt-2 pb-9"
      }
    >
      <div
        className={
          compact
            ? "language-options grid grid-cols-3 gap-4"
            : "language-options grid grid-cols-1 mt-3"
        }
        role="group"
        aria-label="ตัวอย่างตัวเลือกภาษา"
      >
        {options.map((option) => (
          <button
            key={option.value}
            type="button"
            className="language-choice text-button relative flex items-center justify-center text-center"
            aria-pressed={preview === option.value}
            aria-label={option.label}
            onClick={() => setPreview(option.value)}
          >
            <span className="language-choice-text relative inline-flex items-baseline gap-4">
              <span
                className={`language-choice-code shrink-0${option.value === "zh" ? " chinese-code" : ""}`}
                lang={option.lang}
              >
                {option.code}
              </span>
              <span
                className={
                  compact ? "visually-hidden" : "language-choice-label"
                }
                lang={option.lang}
              >
                {option.label}
              </span>
            </span>
          </button>
        ))}
      </div>
      <p
        className="language-preview-note m-0 mt-5 text-center text-xs leading-6 text-wine/65"
        role="status"
        aria-live="polite"
      >
        ตัวเลือกตัวอย่าง: <span lang={selected.lang}>{selected.label}</span> ·
        เนื้อหาเว็บไซต์ยังเป็นภาษาไทย
      </p>
    </div>
  );
}
