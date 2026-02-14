import { useState } from "react";
import type { ToolGuide } from "../types";
import { ToolSection } from "./ToolSection";

interface Props {
  guide: ToolGuide;
  isFav?: boolean;
  onToggleFav?: () => void;
  searchQuery?: string;
}

export function ToolCard({ guide, isFav, onToggleFav, searchQuery }: Props) {
  const [collapsed, setCollapsed] = useState<Record<number, boolean>>({});
  const [copiedSection, setCopiedSection] = useState<number | null>(null);

  const toggleSection = (i: number) => {
    setCollapsed((prev) => ({ ...prev, [i]: !prev[i] }));
  };

  const expandAll = () => setCollapsed({});
  const collapseAll = () => {
    const all: Record<number, boolean> = {};
    guide.sections.forEach((_, i) => (all[i] = true));
    setCollapsed(all);
  };

  const copyAllCodes = async (sectionIndex: number) => {
    const section = guide.sections[sectionIndex];
    if (!section.codes) return;
    const text = section.codes.map((c) => c.code).join("\n\n");
    try {
      await navigator.clipboard.writeText(text);
    } catch {
      const ta = document.createElement("textarea");
      ta.value = text;
      ta.style.position = "fixed";
      ta.style.opacity = "0";
      document.body.appendChild(ta);
      ta.select();
      document.execCommand("copy");
      document.body.removeChild(ta);
    }
    setCopiedSection(sectionIndex);
    setTimeout(() => setCopiedSection(null), 1500);
  };

  return (
    <div>
      {/* 头部卡片 - 渐变背景 */}
      <div className="relative mb-8 overflow-hidden rounded-2xl bg-gradient-to-br from-blue-500 via-indigo-500 to-purple-600 p-6 text-white shadow-lg shadow-blue-500/20 dark:shadow-blue-900/30">
        <div className="absolute inset-0 bg-[url('data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iNjAiIGhlaWdodD0iNjAiIHZpZXdCb3g9IjAgMCA2MCA2MCIgeG1sbnM9Imh0dHA6Ly93d3cudzMub3JnLzIwMDAvc3ZnIj48ZyBmaWxsPSJub25lIiBmaWxsLXJ1bGU9ImV2ZW5vZGQiPjxnIGZpbGw9IiNmZmYiIGZpbGwtb3BhY2l0eT0iMC4wNSI+PHBhdGggZD0iTTM2IDE4YzYuNjI3IDAgMTIgNS4zNzMgMTIgMTJzLTUuMzczIDEyLTEyIDEyLTEyLTUuMzczLTEyLTEyIDUuMzczLTEyIDEyLTEyem0wIDJjLTUuNTIzIDAtMTAgNC40NzctMTAgMTBzNC40NzcgMTAgMTAgMTAgMTAtNC40NzcgMTAtMTAtNC40NzctMTAtMTAtMTB6Ii8+PC9nPjwvZz48L3N2Zz4=')] opacity-50" />
        <div className="relative flex items-start gap-4">
          <span className="flex h-14 w-14 shrink-0 items-center justify-center rounded-2xl bg-white/20 text-3xl backdrop-blur-sm">
            {guide.icon}
          </span>
          <div className="flex-1 min-w-0">
            <div className="flex items-center gap-3 flex-wrap">
              <h2 className="text-2xl font-bold">{guide.name}</h2>
              <a
                href={guide.officialUrl}
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-1 rounded-full bg-white/20 px-3 py-1 text-xs font-medium backdrop-blur-sm transition-colors hover:bg-white/30"
              >
                官网
                <svg className="h-3 w-3" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M10 6H6a2 2 0 00-2 2v10a2 2 0 002 2h10a2 2 0 002-2v-4M14 4h6m0 0v6m0-6L10 14" />
                </svg>
              </a>
              {onToggleFav && (
                <button
                  onClick={onToggleFav}
                  className={`rounded-full px-3 py-1 text-xs font-medium backdrop-blur-sm transition-all ${
                    isFav
                      ? "bg-amber-400/30 text-amber-100 hover:bg-amber-400/40"
                      : "bg-white/10 text-white/70 hover:bg-white/20 hover:text-white"
                  }`}
                >
                  {isFav ? "★ 已收藏" : "☆ 收藏"}
                </button>
              )}
            </div>
            <p className="mt-2 text-sm leading-relaxed text-white/80">
              {guide.description}
            </p>
            <div className="mt-3 flex flex-wrap gap-1.5">
              {guide.tags.map((tag) => (
                <span
                  key={tag}
                  className="rounded-full bg-white/15 px-2.5 py-0.5 text-xs font-medium text-white/90 backdrop-blur-sm"
                >
                  {tag}
                </span>
              ))}
            </div>
          </div>
        </div>
      </div>

      {/* 章节目录 */}
      <div className="mb-6 rounded-xl border border-slate-200/80 bg-white/80 p-5 backdrop-blur-sm dark:border-slate-700/60 dark:bg-slate-800/60">
        <div className="mb-3 flex items-center justify-between">
          <h3 className="flex items-center gap-2 text-sm font-semibold text-slate-600 dark:text-slate-300">
            <svg className="h-4 w-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 10h16M4 14h16M4 18h16" />
            </svg>
            目录
          </h3>
          <div className="flex gap-1">
            <button
              onClick={expandAll}
              className="rounded-lg px-2.5 py-1 text-xs text-slate-500 transition-colors hover:bg-slate-100 hover:text-blue-600 dark:text-slate-400 dark:hover:bg-slate-700 dark:hover:text-blue-400"
            >
              展开全部
            </button>
            <button
              onClick={collapseAll}
              className="rounded-lg px-2.5 py-1 text-xs text-slate-500 transition-colors hover:bg-slate-100 hover:text-blue-600 dark:text-slate-400 dark:hover:bg-slate-700 dark:hover:text-blue-400"
            >
              折叠全部
            </button>
          </div>
        </div>
        <div className="flex flex-wrap gap-2">
          {guide.sections.map((section, i) => (
            <a
              key={i}
              href={`#section-${guide.id}-${i}`}
              className="rounded-lg border border-slate-200 bg-white px-3 py-1.5 text-sm text-slate-600 transition-all hover:-translate-y-0.5 hover:border-blue-300 hover:text-blue-600 hover:shadow-sm dark:border-slate-700 dark:bg-slate-800 dark:text-slate-300 dark:hover:border-blue-600 dark:hover:text-blue-400"
            >
              {section.title}
            </a>
          ))}
        </div>
      </div>

      {/* 各章节内容 */}
      <div className="space-y-3">
        {guide.sections.map((section, i) => (
          <div
            key={i}
            id={`section-${guide.id}-${i}`}
            className="animate-fade-in-up scroll-mt-20 overflow-hidden rounded-xl border border-slate-200/80 bg-white/80 backdrop-blur-sm transition-all dark:border-slate-700/60 dark:bg-slate-800/60"
            style={{ animationDelay: `${i * 50}ms` }}
          >
            <button
              onClick={() => toggleSection(i)}
              className="flex w-full items-center justify-between px-5 py-4 text-left transition-colors hover:bg-slate-50/50 dark:hover:bg-slate-700/30"
            >
              <div className="flex items-center gap-3">
                <span className="flex h-7 w-7 items-center justify-center rounded-lg bg-gradient-to-br from-blue-50 to-indigo-50 text-xs font-bold text-blue-600 dark:from-blue-950/50 dark:to-indigo-950/50 dark:text-blue-400">
                  {i + 1}
                </span>
                <h3 className="font-semibold text-slate-800 dark:text-slate-200">
                  {section.title}
                </h3>
              </div>
              <div className="flex items-center gap-2">
                {section.codes && section.codes.length > 0 && !collapsed[i] && (
                  <span
                    onClick={(e) => {
                      e.stopPropagation();
                      copyAllCodes(i);
                    }}
                    className="flex items-center gap-1 rounded-lg px-2.5 py-1 text-xs text-slate-400 transition-colors hover:bg-slate-100 hover:text-slate-600 dark:hover:bg-slate-700 dark:hover:text-slate-300"
                    title="复制本节所有命令"
                  >
                    <svg className="h-3.5 w-3.5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 16H6a2 2 0 01-2-2V6a2 2 0 012-2h8a2 2 0 012 2v2m-6 12h8a2 2 0 002-2v-8a2 2 0 00-2-2h-8a2 2 0 00-2 2v8a2 2 0 002 2z" />
                    </svg>
                    {copiedSection === i ? "已复制 ✓" : "全部复制"}
                  </span>
                )}
                <svg
                  className={`h-4 w-4 text-slate-400 transition-transform duration-300 ${
                    collapsed[i] ? "" : "rotate-180"
                  }`}
                  fill="none"
                  stroke="currentColor"
                  viewBox="0 0 24 24"
                >
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
                </svg>
              </div>
            </button>
            {!collapsed[i] && (
              <div className="border-t border-slate-100 px-5 pb-5 pt-4 dark:border-slate-700/50">
                <ToolSection section={section} hideTitle searchQuery={searchQuery} />
              </div>
            )}
          </div>
        ))}
      </div>
    </div>
  );
}
