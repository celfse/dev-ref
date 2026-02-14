import type { Section } from "../types";
import { CodeBlock } from "./CodeBlock";

interface Props {
  section: Section;
  hideTitle?: boolean;
  searchQuery?: string;
}

export function ToolSection({ section, hideTitle, searchQuery }: Props) {
  return (
    <div>
      {!hideTitle && (
        <h3 className="mb-1 text-lg font-semibold text-slate-800 dark:text-slate-200">
          {section.title}
        </h3>
      )}
      {section.description && (
        <p className="mb-3 rounded-lg bg-blue-50/50 px-3 py-2 text-sm leading-relaxed text-slate-600 dark:bg-blue-950/20 dark:text-slate-400">
          {section.description}
        </p>
      )}
      {section.codes?.map((block, i) => (
        <CodeBlock key={i} label={block.label} code={block.code} searchQuery={searchQuery} />
      ))}
      {section.notes && (
        <ul className="mt-3 space-y-1.5">
          {section.notes.map((note, i) => (
            <li
              key={i}
              className="flex items-start gap-2 text-sm text-slate-600 dark:text-slate-400"
            >
              <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-amber-400/70" />
              <span className="leading-relaxed">{note}</span>
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}
