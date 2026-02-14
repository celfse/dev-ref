import type { ToolGuide } from "../types";

export const vscode: ToolGuide = {
  id: "vscode",
  name: "VS Code",
  description: "轻量且强大的代码编辑器",
  icon: "💎",
  tags: ["编辑器", "IDE", "开发工具"],
  officialUrl: "https://code.visualstudio.com",
  sections: [
    {
      title: "安装",
      codes: [
        { label: "通过 Scoop", code: "scoop bucket add extras\nscoop install vscode" },
        { label: "通过 winget", code: "winget install Microsoft.VisualStudioCode" },
      ],
    },
    {
      title: "命令行使用",
      codes: [
        { label: "打开当前目录", code: "code ." },
        { label: "打开文件", code: "code <file>" },
        { label: "对比两个文件", code: "code --diff file1 file2" },
        { label: "安装扩展", code: "code --install-extension <ext-id>" },
        { label: "列出已安装扩展", code: "code --list-extensions" },
      ],
    },
    {
      title: "常用快捷键",
      codes: [
        { label: "命令面板", code: "Ctrl + Shift + P" },
        { label: "快速打开文件", code: "Ctrl + P" },
        { label: "全局搜索", code: "Ctrl + Shift + F" },
        { label: "打开终端", code: "Ctrl + `" },
        { label: "侧边栏开关", code: "Ctrl + B" },
        { label: "多光标", code: "Alt + Click 或 Ctrl + Alt + ↑/↓" },
        { label: "选中所有相同词", code: "Ctrl + Shift + L" },
        { label: "移动行", code: "Alt + ↑/↓" },
        { label: "复制行", code: "Shift + Alt + ↑/↓" },
        { label: "删除行", code: "Ctrl + Shift + K" },
        { label: "格式化文档", code: "Shift + Alt + F" },
        { label: "跳转到定义", code: "F12" },
        { label: "返回上一个位置", code: "Alt + ←" },
      ],
    },
    {
      title: "推荐扩展",
      notes: [
        "ESLint — JS/TS 代码检查",
        "Prettier — 代码格式化",
        "GitLens — Git 增强",
        "Error Lens — 内联错误提示",
        "Thunder Client — REST API 测试",
        "Auto Rename Tag — HTML 标签自动重命名",
        "Tailwind CSS IntelliSense — Tailwind 智能提示",
      ],
    },
    {
      title: "常用设置 (settings.json)",
      codes: [
        {
          label: "打开设置文件",
          code: "Ctrl + Shift + P → Preferences: Open User Settings (JSON)",
        },
        {
          label: "推荐配置",
          code: '{\n  "editor.fontSize": 14,\n  "editor.tabSize": 2,\n  "editor.formatOnSave": true,\n  "editor.defaultFormatter": "esbenp.prettier-vscode",\n  "editor.minimap.enabled": false,\n  "files.autoSave": "onFocusChange",\n  "terminal.integrated.defaultProfile.windows": "PowerShell"\n}',
        },
      ],
    },
  ],
};
