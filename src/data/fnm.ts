import type { ToolGuide } from "../types";

export const fnm: ToolGuide = {
  id: "fnm",
  name: "fnm",
  description: "快速、简单的 Node.js 版本管理器，用 Rust 编写",
  icon: "⚡",
  tags: ["nodejs", "版本管理", "命令行"],
  officialUrl: "https://github.com/Schniz/fnm",
  sections: [
    {
      title: "安装",
      codes: [
        { label: "通过 Scoop", code: "scoop install fnm" },
        { label: "通过 winget", code: "winget install Schniz.fnm" },
        { label: "通过 Cargo", code: "cargo install fnm" },
      ],
    },
    {
      title: "配置 Shell",
      description: "安装后需要配置 Shell 自动切换版本",
      codes: [
        {
          label: "PowerShell（添加到 $PROFILE）",
          code: 'fnm env --use-on-cd --shell powershell | Out-String | Invoke-Expression',
        },
        {
          label: "Bash（添加到 ~/.bashrc）",
          code: 'eval "$(fnm env --use-on-cd --shell bash)"',
        },
      ],
    },
    {
      title: "安装 Node.js 版本",
      codes: [
        { label: "安装最新 LTS", code: "fnm install --lts" },
        { label: "安装指定版本", code: "fnm install 20" },
        { label: "安装最新版", code: "fnm install latest" },
      ],
    },
    {
      title: "切换版本",
      codes: [
        { label: "使用指定版本", code: "fnm use 20" },
        { label: "设为默认版本", code: "fnm default 20" },
        { label: "查看当前版本", code: "fnm current" },
      ],
    },
    {
      title: "管理版本",
      codes: [
        { label: "列出已安装版本", code: "fnm list" },
        { label: "列出可安装的远程版本", code: "fnm list-remote" },
        { label: "卸载版本", code: "fnm uninstall 18" },
      ],
    },
    {
      title: "项目级版本锁定",
      description: "在项目根目录创建 .node-version 文件，fnm 会自动切换",
      codes: [
        { label: "写入版本号", code: "node -v > .node-version" },
      ],
      notes: [
        "配合 --use-on-cd 参数，进入目录时自动切换版本",
        "也支持 .nvmrc 文件格式",
      ],
    },
  ],
};
