import type { ToolGuide } from "../types";

export const npm: ToolGuide = {
  id: "npm",
  name: "npm",
  description: "Node.js 默认包管理器，JavaScript 生态最广泛的包注册中心",
  icon: "📦",
  tags: ["javascript", "包管理器", "nodejs"],
  officialUrl: "https://www.npmjs.com",
  sections: [
    {
      title: "安装",
      description: "npm 随 Node.js 一起安装，无需单独安装",
      codes: [
        { label: "通过 Scoop 安装 Node.js（自带 npm）", code: "scoop install nodejs" },
        { label: "验证安装", code: "npm --version" },
      ],
    },
    {
      title: "项目初始化",
      codes: [
        { label: "交互式创建 package.json", code: "npm init" },
        { label: "跳过提问直接创建", code: "npm init -y" },
      ],
    },
    {
      title: "依赖管理",
      codes: [
        { label: "安装所有依赖", code: "npm install" },
        { label: "安装生产依赖", code: "npm install <pkg>" },
        { label: "安装开发依赖", code: "npm install -D <pkg>" },
        { label: "全局安装", code: "npm install -g <pkg>" },
        { label: "卸载依赖", code: "npm uninstall <pkg>" },
        { label: "更新所有依赖", code: "npm update" },
        { label: "查看过时依赖", code: "npm outdated" },
      ],
    },
    {
      title: "运行脚本",
      codes: [
        { label: "运行 package.json 中的脚本", code: "npm run <script>" },
        { label: "常用快捷方式", code: "npm start\nnpm test\nnpm run build" },
        { label: "使用 npx 执行包命令", code: "npx <command>" },
      ],
    },
    {
      title: "查看与搜索",
      codes: [
        { label: "搜索包", code: "npm search <keyword>" },
        { label: "查看包信息", code: "npm info <pkg>" },
        { label: "列出已安装包", code: "npm list" },
        { label: "列出全局包", code: "npm list -g --depth=0" },
      ],
    },
    {
      title: "缓存与配置",
      codes: [
        { label: "清理缓存", code: "npm cache clean --force" },
        { label: "设置淘宝镜像", code: "npm config set registry https://registry.npmmirror.com" },
        { label: "恢复官方源", code: "npm config set registry https://registry.npmjs.org" },
        { label: "查看当前配置", code: "npm config list" },
      ],
    },
  ],
};
