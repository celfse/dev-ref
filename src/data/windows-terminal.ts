import type { ToolGuide } from "../types";

export const windowsTerminal: ToolGuide = {
  id: "windows-terminal",
  name: "Windows Terminal",
  description: "现代化的 Windows 终端，支持多标签、GPU 渲染",
  icon: "🖥️",
  tags: ["windows", "终端", "命令行"],
  officialUrl: "https://aka.ms/terminal",
  sections: [
    {
      title: "安装",
      codes: [
        { label: "通过 winget", code: "winget install Microsoft.WindowsTerminal" },
        { label: "通过 Scoop", code: "scoop install windows-terminal" },
      ],
      notes: ["Windows 11 已预装"],
    },
    {
      title: "常用快捷键",
      codes: [
        { label: "新建标签页", code: "Ctrl + Shift + T" },
        { label: "关闭标签页", code: "Ctrl + Shift + W" },
        { label: "切换标签页", code: "Ctrl + Tab / Ctrl + Shift + Tab" },
        { label: "横向拆分窗格", code: "Alt + Shift + -" },
        { label: "纵向拆分窗格", code: "Alt + Shift + +" },
        { label: "切换窗格", code: "Alt + 方向键" },
        { label: "打开设置", code: "Ctrl + ," },
        { label: "命令面板", code: "Ctrl + Shift + P" },
        { label: "调整字体大小", code: "Ctrl + +/- 或 Ctrl + 滚轮" },
      ],
    },
    {
      title: "设置默认 Shell",
      description: "在设置 → 启动 → 默认配置文件中选择",
      notes: [
        "推荐设置 PowerShell 7 为默认",
        "可以添加 Git Bash、WSL 等作为配置文件",
      ],
    },
    {
      title: "美化终端",
      description: "安装 Oh My Posh 美化提示符",
      codes: [
        { label: "安装 Oh My Posh", code: "scoop install oh-my-posh" },
        {
          label: "添加到 PowerShell Profile",
          code: '# 编辑 $PROFILE\noh-my-posh init pwsh --config "$env:POSH_THEMES_PATH\\paradox.omp.json" | Invoke-Expression',
        },
        { label: "安装 Nerd Font（图标字体）", code: "oh-my-posh font install" },
      ],
      notes: ["安装字体后需在 Terminal 设置中选择对应字体"],
    },
    {
      title: "有用的设置 (settings.json)",
      codes: [
        {
          label: "推荐配置片段",
          code: '{\n  "profiles": {\n    "defaults": {\n      "font": {\n        "face": "CaskaydiaCove Nerd Font",\n        "size": 13\n      },\n      "opacity": 90,\n      "useAcrylic": true\n    }\n  }\n}',
        },
      ],
    },
  ],
};
