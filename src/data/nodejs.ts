import type { ToolGuide } from "../types";

export const nodejs: ToolGuide = {
  id: "nodejs",
  name: "Node.js",
  description: "基于 V8 引擎的 JavaScript 运行时",
  icon: "🟢",
  tags: ["javascript", "运行时", "后端"],
  officialUrl: "https://nodejs.org",
  sections: [
    {
      title: "安装",
      codes: [
        { label: "通过 Scoop", code: "scoop install nodejs" },
        { label: "安装 LTS 版本", code: "scoop install nodejs-lts" },
        { label: "通过 winget", code: "winget install OpenJS.NodeJS.LTS" },
      ],
    },
    {
      title: "版本管理 (fnm)",
      description: "推荐使用 fnm 管理多个 Node.js 版本",
      codes: [
        { label: "安装 fnm", code: "scoop install fnm" },
        { label: "安装指定版本", code: "fnm install 20" },
        { label: "切换版本", code: "fnm use 20" },
        { label: "列出已安装版本", code: "fnm list" },
        { label: "设置默认版本", code: "fnm default 20" },
      ],
    },
    {
      title: "验证安装",
      codes: [
        { code: "node --version" },
        { code: "npm --version" },
      ],
    },
    {
      title: "npm 常用命令",
      codes: [
        { label: "初始化项目", code: "npm init -y" },
        { label: "安装依赖", code: "npm install" },
        { label: "添加依赖", code: "npm install <pkg>" },
        { label: "添加开发依赖", code: "npm install -D <pkg>" },
        { label: "全局安装", code: "npm install -g <pkg>" },
        { label: "运行脚本", code: "npm run <script>" },
        { label: "查看全局包", code: "npm list -g --depth=0" },
      ],
    },
    {
      title: "镜像配置",
      description: "国内用户可配置淘宝镜像加速",
      codes: [
        {
          label: "设置淘宝镜像",
          code: "npm config set registry https://registry.npmmirror.com",
        },
        {
          label: "恢复官方源",
          code: "npm config set registry https://registry.npmjs.org",
        },
        { label: "查看当前源", code: "npm config get registry" },
      ],
    },
  ],
};
