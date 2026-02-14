import { useCallback, useEffect, useMemo, useRef, useState } from "react";
import { guides } from "./data";
import { Sidebar } from "./components/Sidebar";
import { ToolCard } from "./components/ToolCard";
import { DarkModeToggle } from "./components/DarkModeToggle";
import { BackToTop } from "./components/BackToTop";

function useFavorites() {
  const [favs, setFavs] = useState<string[]>(() => {
    try {
      return JSON.parse(localStorage.getItem("dev-ref-favorites") || "[]");
    } catch {
      return [];
    }
  });
  const toggle = useCallback((id: string) => {
    setFavs((prev) => {
      const next = prev.includes(id)
        ? prev.filter((f) => f !== id)
        : [...prev, id];
      localStorage.setItem("dev-ref-favorites", JSON.stringify(next));
      return next;
    });
  }, []);
  return { favs, toggle };
}

function useRecent(maxCount = 5) {
  const [recents, setRecents] = useState<string[]>(() => {
    try {
      return JSON.parse(localStorage.getItem("dev-ref-recents") || "[]");
    } catch {
      return [];
    }
  });
  const add = useCallback((id: string) => {
    setRecents((prev) => {
      const next = [id, ...prev.filter((r) => r !== id)].slice(0, maxCount);
      localStorage.setItem("dev-ref-recents", JSON.stringify(next));
      return next;
    });
  }, [maxCount]);
  return { recents, add };
}

function App() {
  const [search, setSearch] = useState("");
  const [activeId, setActiveId] = useState<string | null>(null);
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const [activeTag, setActiveTag] = useState<string | null>(null);
  const searchRef = useRef<HTMLInputElement>(null);
  const { favs, toggle: toggleFav } = useFavorites();
  const { recents, add: addRecent } = useRecent();

  // 收集所有标签及计数
  const { allTags, tagCounts } = useMemo(() => {
    const counts: Record<string, number> = {};
    guides.forEach((g) => g.tags.forEach((t) => {
      counts[t] = (counts[t] || 0) + 1;
    }));
    return { allTags: Object.keys(counts).sort(), tagCounts: counts };
  }, []);

  const filtered = useMemo(() => {
    let result = guides;
    if (activeTag) {
      result = result.filter((g) => g.tags.includes(activeTag));
    }
    if (search.trim()) {
      const q = search.toLowerCase();
      result = result.filter(
        (g) =>
          g.name.toLowerCase().includes(q) ||
          g.description.toLowerCase().includes(q) ||
          g.tags.some((t) => t.toLowerCase().includes(q)) ||
          g.sections.some(
            (s) =>
              s.title.toLowerCase().includes(q) ||
              s.codes?.some(
                (c) =>
                  c.code.toLowerCase().includes(q) ||
                  c.label?.toLowerCase().includes(q)
              )
          )
      );
    }
    // 收藏置顶
    return result.sort((a, b) => {
      const aFav = favs.includes(a.id) ? 0 : 1;
      const bFav = favs.includes(b.id) ? 0 : 1;
      return aFav - bFav;
    });
  }, [search, activeTag, favs]);

  // 键盘快捷键：Ctrl+K 搜索、Escape 清空、↑↓ 导航
  useEffect(() => {
    const handler = (e: KeyboardEvent) => {
      if ((e.ctrlKey || e.metaKey) && e.key === "k") {
        e.preventDefault();
        searchRef.current?.focus();
      }
      if (e.key === "Escape") {
        searchRef.current?.blur();
        setSearch("");
        setActiveTag(null);
      }
      // 仅在搜索框未聚焦且未在详情页时启用导航
      const isInputFocused = document.activeElement === searchRef.current;
      if (isInputFocused || activeId) return;

      if (e.key === "ArrowDown" || e.key === "ArrowUp") {
        e.preventDefault();
        setActiveId((prev) => {
          const ids = filtered.map((g) => g.id);
          if (ids.length === 0) return prev;
          if (!prev) return ids[e.key === "ArrowDown" ? 0 : ids.length - 1];
          const idx = ids.indexOf(prev);
          const next = e.key === "ArrowDown" ? idx + 1 : idx - 1;
          if (next < 0 || next >= ids.length) return prev;
          return ids[next];
        });
      }
    };
    window.addEventListener("keydown", handler);
    return () => window.removeEventListener("keydown", handler);
  }, [activeId, filtered]);

  const activeGuide = activeId ? guides.find((g) => g.id === activeId) : null;

  return (
    <div className="flex h-screen bg-gradient-to-br from-slate-50 via-white to-slate-100 dark:from-slate-950 dark:via-slate-900 dark:to-slate-950">
      {/* 侧边栏 */}
      <Sidebar
        guides={filtered}
        search={search}
        onSearchChange={(v) => {
          setSearch(v);
          setActiveId(null);
        }}
        activeId={activeId}
        onSelect={(id) => {
          setActiveId(id);
          addRecent(id);
        }}
        recents={recents}
        open={sidebarOpen}
        onClose={() => setSidebarOpen(false)}
        searchRef={searchRef}
        favs={favs}
        onToggleFav={toggleFav}
        allTags={allTags}
        activeTag={activeTag}
        onTagChange={(tag) => {
          setActiveTag(tag);
          setActiveId(null);
        }}
        tagCounts={tagCounts}
        totalCount={guides.length}
      />

      {/* 主内容区 */}
      <div className="flex flex-1 flex-col overflow-hidden">
        {/* 顶部栏 */}
        <header className="flex items-center gap-3 border-b border-slate-200/80 bg-white/70 px-5 py-3 backdrop-blur-md dark:border-slate-700/60 dark:bg-slate-900/70">
          <button
            onClick={() => setSidebarOpen(true)}
            className="rounded-xl p-2 text-slate-500 transition-colors hover:bg-slate-100 lg:hidden dark:text-slate-400 dark:hover:bg-slate-800"
            aria-label="打开菜单"
          >
            <svg className="h-5 w-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />
            </svg>
          </button>

          {/* 面包屑导航 */}
          <div className="flex flex-1 items-center gap-1.5 text-sm">
            <button
              onClick={() => setActiveId(null)}
              className={`font-medium transition-colors ${
                activeGuide
                  ? "text-slate-400 hover:text-blue-600 dark:text-slate-500 dark:hover:text-blue-400"
                  : "text-slate-800 dark:text-white"
              }`}
            >
              工具速查
            </button>
            {activeGuide && (
              <>
                <svg className="h-4 w-4 text-slate-300 dark:text-slate-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
                </svg>
                <span className="flex items-center gap-2 font-medium text-slate-800 dark:text-white">
                  <span className="text-lg">{activeGuide.icon}</span>
                  {activeGuide.name}
                </span>
              </>
            )}
          </div>

          <DarkModeToggle />
        </header>

        {/* 内容 */}
        <main className="flex-1 overflow-y-auto" id="main-content">
          <div className="mx-auto max-w-4xl px-6 py-8">
            {activeGuide ? (
              <div className="animate-fade-in-up">
                <ToolCard
                  guide={activeGuide}
                  isFav={favs.includes(activeGuide.id)}
                  onToggleFav={() => toggleFav(activeGuide.id)}
                  searchQuery={search}
                />
              </div>
            ) : filtered.length === 0 ? (
              <div className="flex flex-col items-center py-20 text-slate-400">
                <svg className="mb-4 h-16 w-16 text-slate-300 dark:text-slate-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1} d="M9.172 16.172a4 4 0 015.656 0M9 10h.01M15 10h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
                </svg>
                <p className="text-lg font-medium text-slate-500 dark:text-slate-400">没有找到匹配的工具</p>
                <p className="mt-1 text-sm">试试其他关键词？</p>
              </div>
            ) : (
              <>
                <div className="mb-6">
                  <h2 className="text-2xl font-bold text-slate-800 dark:text-white">
                    工具速查
                  </h2>
                  <p className="mt-1 text-sm text-slate-400">
                    共 {filtered.length} 个工具 · 选择查看详情 ·{" "}
                    <kbd className="rounded-md border border-slate-200 bg-slate-100 px-1.5 py-0.5 font-mono text-[10px] font-medium text-slate-500 dark:border-slate-600 dark:bg-slate-800 dark:text-slate-400">
                      Ctrl+K
                    </kbd>{" "}
                    搜索
                  </p>
                </div>
                <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
                  {filtered.map((guide, index) => (
                    <button
                      key={guide.id}
                      onClick={() => setActiveId(guide.id)}
                      className="card-gradient animate-fade-in-up p-5 text-left"
                      style={{ animationDelay: `${index * 40}ms` }}
                    >
                      <div className="mb-3 flex items-center justify-between">
                        <span className="flex h-11 w-11 items-center justify-center rounded-xl bg-slate-100/80 text-2xl dark:bg-slate-700/80">
                          {guide.icon}
                        </span>
                        {favs.includes(guide.id) && (
                          <span className="text-amber-400">★</span>
                        )}
                      </div>
                      <h3 className="font-semibold text-slate-800 dark:text-white">
                        {guide.name}
                      </h3>
                      <p className="mt-1 line-clamp-2 text-sm leading-relaxed text-slate-500 dark:text-slate-400">
                        {guide.description}
                      </p>
                      <div className="mt-3 flex flex-wrap gap-1">
                        {guide.tags.slice(0, 3).map((tag) => (
                          <span
                            key={tag}
                            className="rounded-md bg-slate-100/80 px-2 py-0.5 text-[10px] font-medium text-slate-500 dark:bg-slate-700/60 dark:text-slate-400"
                          >
                            {tag}
                          </span>
                        ))}
                      </div>
                    </button>
                  ))}
                </div>
              </>
            )}
          </div>
          <BackToTop scrollContainerId="main-content" />
        </main>
      </div>
    </div>
  );
}

export default App;
