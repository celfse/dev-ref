import type { ToolGuide } from "../types";

export const scoop: ToolGuide = {
  id: "scoop",
  name: "Scoop",
  description: "Windows 命令行包管理器，轻松安装和管理开发工具",
  icon: "🪣",
  tags: ["windows", "包管理器", "命令行"],
  officialUrl: "https://scoop.sh",
  sections: [
    {
      title: "前提条件",
      notes: [
        "PowerShell 7+ 或 Windows PowerShell 5.1+",
        ".NET Framework 4.5+",
      ],
    },
    {
      title: "标准安装",
      codes: [
        {
          label: "允许执行远程脚本",
          code: "Set-ExecutionPolicy -ExecutionPolicy RemoteSigned -Scope CurrentUser",
        },
        { label: "安装 Scoop", code: "irm get.scoop.sh | iex" },
      ],
    },
    {
      title: "连接错误处理",
      description:
        "如果遇到「基础连接已经关闭: 接收时发生错误」，通常是 TLS 版本问题",
      codes: [
        {
          label: "强制 TLS 1.2 后重试",
          code: "[Net.ServicePointManager]::SecurityProtocol = [Net.SecurityProtocolType]::Tls12\nirm get.scoop.sh | iex",
        },
        {
          label: "使用国内镜像",
          code: "[Net.ServicePointManager]::SecurityProtocol = [Net.SecurityProtocolType]::Tls12\nirm https://gitee.com/glsnames/scoop-installer/raw/master/bin/install.ps1 | iex",
        },
      ],
    },
    {
      title: "管理员身份安装",
      description: "如果你的用户名是 Administrator，默认安装会被拒绝",
      codes: [
        {
          label: "下载安装脚本后以管理员模式运行",
          code: 'irm get.scoop.sh -outfile "install.ps1"\n.\\install.ps1 -RunAsAdmin',
        },
      ],
    },
    {
      title: "代理环境安装",
      description: "如果你使用代理上网",
      codes: [
        {
          label: "设置代理后安装",
          code: '$env:HTTP_PROXY = "http://127.0.0.1:端口号"\n$env:HTTPS_PROXY = "http://127.0.0.1:端口号"\n[Net.ServicePointManager]::SecurityProtocol = [Net.SecurityProtocolType]::Tls12\nirm get.scoop.sh | iex',
        },
      ],
    },
    {
      title: "验证安装",
      codes: [{ code: "scoop --version" }],
    },
    {
      title: "常用命令",
      codes: [
        { label: "安装应用", code: "scoop install <app>" },
        { label: "搜索应用", code: "scoop search <app>" },
        { label: "更新 Scoop", code: "scoop update" },
        { label: "更新所有应用", code: "scoop update *" },
        { label: "列出已安装", code: "scoop list" },
        { label: "卸载应用", code: "scoop uninstall <app>" },
        { label: "添加 extras 仓库", code: "scoop bucket add extras" },
      ],
    },
    {
      title: "PATH 问题",
      description: "安装后命令找不到，可能是 PATH 未刷新",
      codes: [
        {
          label: "手动添加到当前会话",
          code: '$env:PATH = "$env:USERPROFILE\\scoop\\shims;$env:PATH"',
        },
      ],
      notes: ["或者关闭终端重新打开即可"],
    },
  ],
};
