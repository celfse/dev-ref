import type { ToolGuide } from "../types";

export const pnpm: ToolGuide = {
  id: "pnpm",
  name: "pnpm",
  description: "快速、节省磁盘空间的 Node.js 包管理器",
  icon: "📦",
  tags: ["javascript", "包管理器", "nodejs"],
  officialUrl: "https://pnpm.io",
  sections: [
    {
      title: "安装",
      codes: [
        { label: "通过 Scoop", code: "scoop install pnpm" },
        { label: "通过 npm", code: "npm install -g pnpm" },
        { label: "通过 winget", code: "winget install pnpm.pnpm" },
        { label: "通过 PowerShell", code: "iwr https://get.pnpm.io/install.ps1 -useb | iex" },
      ],
    },
    {
      title: "验证安装",
      codes: [{ code: "pnpm --version" }],
    },
    {
      title: "常用命令",
      codes: [
        { label: "初始化项目", code: "pnpm init" },
        { label: "安装依赖", code: "pnpm install" },
        { label: "添加依赖", code: "pnpm add <pkg>" },
        { label: "添加开发依赖", code: "pnpm add -D <pkg>" },
        { label: "全局安装", code: "pnpm add -g <pkg>" },
        { label: "移除依赖", code: "pnpm remove <pkg>" },
        { label: "运行脚本", code: "pnpm run <script>" },
        { label: "运行脚本（简写）", code: "pnpm <script>" },
        { label: "更新依赖", code: "pnpm update" },
        { label: "交互式更新", code: "pnpm update -i --latest" },
      ],
    },
    {
      title: "对比 npm 命令",
      codes: [
        { label: "npm install →", code: "pnpm install" },
        { label: "npm install <pkg> →", code: "pnpm add <pkg>" },
        { label: "npm run dev →", code: "pnpm dev" },
        { label: "npx →", code: "pnpm dlx" },
        { label: "npm ci →", code: "pnpm install --frozen-lockfile" },
      ],
    },
    {
      title: "Monorepo (工作区)",
      description: "pnpm 原生支持 monorepo",
      codes: [
        {
          label: "pnpm-workspace.yaml",
          code: 'packages:\n  - "packages/*"\n  - "apps/*"',
        },
        { label: "给指定包添加依赖", code: "pnpm add <pkg> --filter <workspace>" },
        { label: "在所有包中运行脚本", code: "pnpm -r run build" },
      ],
    },
    {
      title: "镜像配置",
      codes: [
        {
          label: "设置淘宝镜像",
          code: "pnpm config set registry https://registry.npmmirror.com",
        },
        { label: "查看当前源", code: "pnpm config get registry" },
      ],
    },
  ],
};
