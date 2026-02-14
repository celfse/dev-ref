import type { RefObject } from "react";
import type { ToolGuide } from "../types";

interface Props {
  guides: ToolGuide[];
  search: string;
  onSearchChange: (value: string) => void;
  activeId: string | null;
  onSelect: (id: string) => void;
  open: boolean;
  onClose: () => void;
  searchRef: RefObject<HTMLInputElement | null>;
  favs: string[];
  onToggleFav: (id: string) => void;
  allTags: string[];
  activeTag: string | null;
  onTagChange: (tag: string | null) => void;
  tagCounts: Record<string, number>;
  totalCount: number;
  recents: string[];
}

export function Sidebar({
  guides,
  search,
  onSearchChange,
  activeId,
  onSelect,
  open,
  onClose,
  searchRef,
  favs,
  onToggleFav,
  allTags,
  activeTag,
  onTagChange,
  tagCounts,
  totalCount,
  recents,
}: Props) {
  return (
    <>
      {/* 移动端遮罩 */}
      {open && (
        <div
          className="fixed inset-0 z-20 bg-black/50 backdrop-blur-sm lg:hidden"
          onClick={onClose}
        />
      )}
      <aside
        className={`fixed top-0 left-0 z-30 flex h-full w-72 shrink-0 flex-col bg-white/95 shadow-xl backdrop-blur-md transition-transform duration-300 ease-out dark:bg-slate-900/95 lg:static lg:translate-x-0 lg:shadow-none lg:border-r lg:border-slate-200/80 dark:lg:border-slate-700/80 ${
          open ? "translate-x-0" : "-translate-x-full"
        }`}
      >
        {/* Logo区域 - 渐变背景 */}
        <div className="relative overflow-hidden px-5 pt-6 pb-4">
          <div className="absolute inset-0 bg-gradient-to-br from-blue-500/5 via-purple-500/5 to-pink-500/5 dark:from-blue-500/10 dark:via-purple-500/10 dark:to-pink-500/10" />
          <div className="relative">
            <h1 className="text-xl font-bold tracking-tight text-slate-800 dark:text-white">
              <span className="mr-2 inline-block">📖</span>
              <span className="bg-gradient-to-r from-blue-600 to-purple-600 bg-clip-text text-transparent dark:from-blue-400 dark:to-purple-400">
                Dev Reference
              </span>
            </h1>
            <p className="mt-1 text-xs text-slate-400 dark:text-slate-500">
              开发者速查手册 · {guides.length} 个工具
            </p>
          </div>
        </div>

        {/* 搜索框 */}
        <div className="px-4 pb-3">
          <div className="relative">
            <svg
              className="absolute top-1/2 left-3 h-4 w-4 -translate-y-1/2 text-slate-400"
              fill="none"
              stroke="currentColor"
              viewBox="0 0 24 24"
            >
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
            </svg>
            <input
              ref={searchRef}
              type="text"
              placeholder="搜索...  Ctrl+K"
              value={search}
              onChange={(e) => onSearchChange(e.target.value)}
              className="w-full rounded-xl border border-slate-200 bg-slate-50/80 py-2.5 pl-9 pr-8 text-sm outline-none transition-all placeholder:text-slate-400 focus:border-blue-400 focus:bg-white focus:shadow-sm focus:ring-2 focus:ring-blue-500/10 dark:border-slate-700 dark:bg-slate-800/60 dark:text-white dark:placeholder:text-slate-500 dark:focus:border-blue-500 dark:focus:bg-slate-800"
            />
            {search && (
              <button
                onClick={() => onSearchChange("")}
                className="absolute top-1/2 right-2.5 -translate-y-1/2 rounded-full p-0.5 text-slate-400 transition-colors hover:bg-slate-200 hover:text-slate-600 dark:hover:bg-slate-700 dark:hover:text-slate-300"
              >
                <svg className="h-3.5 w-3.5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                </svg>
              </button>
            )}
          </div>
        </div>

        {/* 标签筛选 */}
        <div className="hide-scrollbar flex flex-wrap gap-1.5 px-4 pb-3">
          <button
            onClick={() => onTagChange(null)}
            className={`rounded-full px-3 py-1 text-xs font-medium transition-all duration-200 ${
              !activeTag
                ? "bg-gradient-to-r from-blue-600 to-indigo-600 text-white shadow-sm shadow-blue-500/25"
                : "bg-slate-100 text-slate-500 hover:bg-slate-200 hover:text-slate-700 dark:bg-slate-800 dark:text-slate-400 dark:hover:bg-slate-700 dark:hover:text-slate-300"
            }`}
          >
            全部
            <span className="ml-1 opacity-70">{totalCount}</span>
          </button>
          {allTags.map((tag) => (
            <button
              key={tag}
              onClick={() => onTagChange(activeTag === tag ? null : tag)}
              className={`rounded-full px-3 py-1 text-xs font-medium transition-all duration-200 ${
                activeTag === tag
                  ? "bg-gradient-to-r from-blue-600 to-indigo-600 text-white shadow-sm shadow-blue-500/25"
                  : "bg-slate-100 text-slate-500 hover:bg-slate-200 hover:text-slate-700 dark:bg-slate-800 dark:text-slate-400 dark:hover:bg-slate-700 dark:hover:text-slate-300"
              }`}
            >
              {tag}
              <span className="ml-1 opacity-70">{tagCounts[tag] ?? 0}</span>
            </button>
          ))}
        </div>

        {/* 分割线 */}
        <div className="mx-4 border-t border-slate-100 dark:border-slate-800" />

        {/* 导航列表 */}
        <nav className="flex-1 overflow-y-auto px-3 py-3">
          {/* 最近查看 */}
          {recents.length > 0 && !search && !activeTag && (
            <div className="mb-3">
              <p className="mb-1.5 px-3 text-[10px] font-semibold uppercase tracking-wider text-slate-400 dark:text-slate-500">
                最近查看
              </p>
              {recents.map((id) => {
                const g = guides.find((g) => g.id === id);
                if (!g) return null;
                return (
                  <button
                    key={`recent-${id}`}
                    onClick={() => {
                      onSelect(id);
                      onClose();
                    }}
                    className="flex w-full items-center gap-2.5 rounded-lg px-3 py-1.5 text-left text-sm text-slate-500 transition-colors hover:bg-slate-50 dark:text-slate-400 dark:hover:bg-slate-800/60"
                  >
                    <span className="text-base">{g.icon}</span>
                    <span className="truncate text-xs">{g.name}</span>
                  </button>
                );
              })}
              <div className="mx-3 mt-2 border-t border-slate-100 dark:border-slate-800" />
            </div>
          )}

          {guides.length === 0 ? (
            <div className="flex flex-col items-center py-8 text-slate-400">
              <svg className="mb-2 h-10 w-10 text-slate-300 dark:text-slate-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
              </svg>
              <p className="text-sm">无匹配结果</p>
            </div>
          ) : (
            guides.map((g, index) => (
              <div
                key={g.id}
                className="group relative mb-0.5 animate-fade-in-up"
                style={{ animationDelay: `${index * 30}ms` }}
              >
                <button
                  onClick={() => {
                    onSelect(g.id);
                    onClose();
                  }}
                  className={`flex w-full items-center gap-3 rounded-xl px-3 py-2.5 text-left text-sm transition-all duration-200 ${
                    activeId === g.id
                      ? "bg-gradient-to-r from-blue-50 to-indigo-50 font-medium text-blue-700 shadow-sm ring-1 ring-blue-200/50 dark:from-blue-950/40 dark:to-indigo-950/40 dark:text-blue-300 dark:ring-blue-800/30"
                      : "text-slate-600 hover:bg-slate-50 dark:text-slate-400 dark:hover:bg-slate-800/60"
                  }`}
                >
                  <span className={`flex h-9 w-9 shrink-0 items-center justify-center rounded-lg text-lg ${
                    activeId === g.id
                      ? "bg-white shadow-sm dark:bg-slate-800"
                      : "bg-slate-100/80 dark:bg-slate-800/80"
                  }`}>
                    {g.icon}
                  </span>
                  <div className="min-w-0 flex-1">
                    <div className="flex items-center gap-1.5">
                      <span className="truncate font-medium text-slate-800 dark:text-slate-200">
                        {g.name}
                      </span>
                      {favs.includes(g.id) && (
                        <span className="shrink-0 text-xs text-amber-400">★</span>
                      )}
                    </div>
                    <div className="truncate text-xs text-slate-400 dark:text-slate-500">
                      {g.description}
                    </div>
                  </div>
                </button>
                <button
                  onClick={(e) => {
                    e.stopPropagation();
                    onToggleFav(g.id);
                  }}
                  className="absolute top-1/2 right-2 -translate-y-1/2 rounded-lg p-1.5 text-sm text-slate-300 opacity-0 transition-all hover:scale-110 hover:text-amber-400 group-hover:opacity-100 dark:text-slate-600 dark:hover:text-amber-400"
                  title={favs.includes(g.id) ? "取消收藏" : "收藏"}
                >
                  {favs.includes(g.id) ? "★" : "☆"}
                </button>
              </div>
            ))
          )}
        </nav>

        {/* 底部信息 */}
        <div className="border-t border-slate-100 px-5 py-3 dark:border-slate-800">
          <p className="text-center text-[10px] text-slate-400 dark:text-slate-600">
            src/data/ 下新建文件即可添加工具
          </p>
        </div>
      </aside>
    </>
  );
}
