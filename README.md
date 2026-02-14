# Dev Reference

开发者速查手册 — 快速查阅常用开发工具的安装与命令参考。

## 技术栈

- React 19 + TypeScript
- Vite 7
- Tailwind CSS 4

## 开发

```bash
bun install
bun dev
```

## 添加新工具

1. 在 `src/data/` 下新建 `.ts` 文件，导出 `ToolGuide` 对象
2. 在 `src/data/index.ts` 中导入并添加到 `guides` 数组

## 功能

- 侧边栏导航 + 搜索（Ctrl+K）
- 标签筛选
- 暗色模式切换
- 收藏/书签（localStorage）
- 可折叠章节 + 一键复制命令
- 回到顶部
