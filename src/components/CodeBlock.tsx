import { useState } from "react";

interface Props {
  label?: string;
  code: string;
  searchQuery?: string;
}

function highlightText(text: string, query: string) {
  if (!query.trim()) return [text];
  const escaped = query.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
  const regex = new RegExp(`(${escaped})`, "gi");
  const parts = text.split(regex);
  return parts.map((part, i) =>
    regex.test(part) ? (
      <mark key={i} className="rounded bg-amber-300/40 px-0.5 text-amber-200">
        {part}
      </mark>
    ) : (
      part
    )
  );
}

export function CodeBlock({ label, code, searchQuery }: Props) {
  const [copied, setCopied] = useState(false);

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(code);
      setCopied(true);
      setTimeout(() => setCopied(false), 1500);
    } catch {
      // 降级：使用 textarea 方案
      const ta = document.createElement("textarea");
      ta.value = code;
      ta.style.position = "fixed";
      ta.style.opacity = "0";
      document.body.appendChild(ta);
      ta.select();
      document.execCommand("copy");
      document.body.removeChild(ta);
      setCopied(true);
      setTimeout(() => setCopied(false), 1500);
    }
  };

  return (
    <div className="mb-3">
      {label && (
        <div className="mb-1 flex items-center gap-1.5">
          <span className="h-1.5 w-1.5 rounded-full bg-blue-400/60" />
          <span className="text-sm font-medium text-slate-600 dark:text-slate-400">
            {label}
          </span>
        </div>
      )}
      <div className="group relative">
        <pre className="code-bg overflow-x-auto rounded-xl p-4 text-[13px] leading-relaxed text-slate-200 ring-1 ring-white/5">
          <code>{searchQuery ? highlightText(code, searchQuery) : code}</code>
        </pre>
        <button
          onClick={handleCopy}
          className={`absolute top-2.5 right-2.5 flex items-center gap-1 rounded-lg px-2.5 py-1.5 text-xs font-medium transition-all ${
            copied
              ? "bg-green-500/20 text-green-400"
              : "bg-slate-700/80 text-slate-400 opacity-0 backdrop-blur-sm hover:bg-slate-600/80 hover:text-slate-200 group-hover:opacity-100"
          }`}
        >
          {copied ? (
            <>
              <svg className="h-3 w-3" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
              </svg>
              已复制
            </>
          ) : (
            <>
              <svg className="h-3 w-3" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 16H6a2 2 0 01-2-2V6a2 2 0 012-2h8a2 2 0 012 2v2m-6 12h8a2 2 0 002-2v-8a2 2 0 00-2-2h-8a2 2 0 00-2 2v8a2 2 0 002 2z" />
              </svg>
              复制
            </>
          )}
        </button>
      </div>
    </div>
  );
}
