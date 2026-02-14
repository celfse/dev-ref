import type { ToolGuide } from "../types";

export const bun: ToolGuide = {
  id: "bun",
  name: "Bun",
  description: "高性能 JavaScript/TypeScript 运行时、打包器和包管理器",
  icon: "🥟",
  tags: ["javascript", "typescript", "运行时", "包管理器"],
  officialUrl: "https://bun.sh",
  sections: [
    {
      title: "Windows 安装",
      codes: [
        { label: "通过 Scoop（推荐）", code: "scoop install bun" },
        { label: "通过 npm", code: "npm install -g bun" },
        {
          label: "通过 PowerShell 官方脚本",
          code: "irm bun.sh/install.ps1 | iex",
        },
      ],
    },
    {
      title: "macOS / Linux 安装",
      codes: [
        {
          label: "通过 curl",
          code: "curl -fsSL https://bun.sh/install | bash",
        },
        { label: "通过 Homebrew", code: "brew install oven-sh/bun/bun" },
      ],
    },
    {
      title: "验证安装",
      codes: [{ code: "bun --version" }],
    },
    {
      title: "常用命令",
      codes: [
        { label: "初始化项目", code: "bun init" },
        { label: "安装依赖", code: "bun install" },
        { label: "添加依赖", code: "bun add <pkg>" },
        { label: "添加开发依赖", code: "bun add -d <pkg>" },
        { label: "移除依赖", code: "bun remove <pkg>" },
        { label: "运行脚本", code: "bun run <script>" },
        { label: "启动开发服务器", code: "bun dev" },
        { label: "运行 TS 文件", code: "bun run file.ts" },
        { label: "创建项目", code: "bun create vite my-app --template react-ts" },
      ],
    },
    {
      title: "对比 npm 命令",
      codes: [
        { label: "npm install → ", code: "bun install" },
        { label: "npm run dev → ", code: "bun dev" },
        { label: "npx → ", code: "bunx" },
      ],
    },
    {
      title: "更新 Bun",
      codes: [
        { label: "通过 Scoop", code: "scoop update bun" },
        { label: "自更新", code: "bun upgrade" },
      ],
    },
  ],
};
