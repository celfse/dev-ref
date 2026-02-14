import type { ToolGuide } from "../types";

export const powershell: ToolGuide = {
  id: "powershell",
  name: "PowerShell",
  description: "Windows 下强大的命令行 Shell 和脚本语言",
  icon: "💻",
  tags: ["windows", "shell", "脚本"],
  officialUrl: "https://learn.microsoft.com/powershell/",
  sections: [
    {
      title: "安装 PowerShell 7",
      description: "Windows 自带 PowerShell 5.1，推荐安装最新版 PowerShell 7",
      codes: [
        { label: "通过 Scoop", code: "scoop install pwsh" },
        { label: "通过 winget", code: "winget install Microsoft.PowerShell" },
      ],
    },
    {
      title: "验证版本",
      codes: [{ code: "$PSVersionTable.PSVersion" }],
    },
    {
      title: "执行策略",
      description: "运行脚本前可能需要修改执行策略",
      codes: [
        {
          label: "查看当前策略",
          code: "Get-ExecutionPolicy",
        },
        {
          label: "允许本地脚本",
          code: "Set-ExecutionPolicy -ExecutionPolicy RemoteSigned -Scope CurrentUser",
        },
      ],
    },
    {
      title: "常用命令",
      codes: [
        { label: "列出文件", code: "Get-ChildItem  # 或 ls / dir" },
        { label: "查看文件内容", code: "Get-Content file.txt  # 或 cat" },
        { label: "查找命令", code: "Get-Command *keyword*" },
        { label: "获取帮助", code: "Get-Help <cmdlet> -Examples" },
        { label: "环境变量", code: "$env:PATH" },
        { label: "管道筛选", code: "Get-Process | Where-Object { $_.CPU -gt 10 }" },
        { label: "创建别名", code: "Set-Alias -Name ll -Value Get-ChildItem" },
      ],
    },
    {
      title: "Profile 配置",
      description: "自定义 PowerShell 启动行为",
      codes: [
        { label: "查看 Profile 路径", code: "$PROFILE" },
        { label: "创建/编辑 Profile", code: "notepad $PROFILE" },
        {
          label: "示例：添加常用别名和 PATH",
          code: '# 添加到 $PROFILE 文件中\nSet-Alias -Name g -Value git\n$env:PATH = "$env:USERPROFILE\\scoop\\shims;$env:PATH"',
        },
      ],
    },
  ],
};
