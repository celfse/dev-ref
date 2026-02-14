import type { ToolGuide } from "../types";

export const winget: ToolGuide = {
  id: "winget",
  name: "winget",
  description: "Windows 官方包管理器，可从命令行安装和管理应用程序",
  icon: "🪟",
  tags: ["windows", "包管理器", "命令行"],
  officialUrl: "https://learn.microsoft.com/windows/package-manager/winget/",
  sections: [
    {
      title: "检查是否已安装",
      description: "Windows 10 (1809+) 和 Windows 11 通常已预装",
      codes: [
        { code: "winget --version" },
      ],
      notes: [
        "如未安装，可从 Microsoft Store 搜索「应用安装程序」获取",
      ],
    },
    {
      title: "搜索应用",
      codes: [
        { label: "关键词搜索", code: "winget search <keyword>" },
        { label: "精确匹配名称", code: "winget search --name <name>" },
        { label: "按 ID 搜索", code: "winget search --id <id>" },
      ],
    },
    {
      title: "安装应用",
      codes: [
        { label: "安装应用", code: "winget install <app>" },
        { label: "通过 ID 安装（推荐，更精确）", code: "winget install --id Git.Git" },
        { label: "静默安装", code: "winget install --id <id> --silent" },
        { label: "指定版本安装", code: "winget install --id <id> --version <ver>" },
      ],
    },
    {
      title: "更新应用",
      codes: [
        { label: "查看可更新的应用", code: "winget upgrade" },
        { label: "更新指定应用", code: "winget upgrade --id <id>" },
        { label: "更新所有应用", code: "winget upgrade --all" },
      ],
    },
    {
      title: "卸载与列表",
      codes: [
        { label: "卸载应用", code: "winget uninstall <app>" },
        { label: "列出已安装应用", code: "winget list" },
      ],
    },
    {
      title: "导出与导入",
      description: "批量管理多台机器的应用安装",
      codes: [
        { label: "导出已安装应用列表", code: "winget export -o apps.json" },
        { label: "从文件导入安装", code: "winget import -i apps.json" },
      ],
    },
    {
      title: "常用应用 ID",
      codes: [
        {
          label: "常见开发工具",
          code: "winget install --id Git.Git\nwinget install --id Microsoft.VisualStudioCode\nwinget install --id Python.Python.3.12\nwinget install --id OpenJS.NodeJS.LTS\nwinget install --id Docker.DockerDesktop",
        },
      ],
    },
  ],
};
