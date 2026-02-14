import type { ToolGuide } from "../types";

export const wsl: ToolGuide = {
  id: "wsl",
  name: "WSL",
  description: "Windows Subsystem for Linux — 在 Windows 上运行 Linux",
  icon: "🐧",
  tags: ["windows", "linux", "虚拟化"],
  officialUrl: "https://learn.microsoft.com/windows/wsl/",
  sections: [
    {
      title: "安装",
      codes: [
        { label: "安装默认发行版 (Ubuntu)", code: "wsl --install" },
        { label: "安装指定发行版", code: "wsl --install -d <distro>" },
        { label: "查看可用发行版", code: "wsl --list --online" },
      ],
      notes: ["需要管理员权限运行", "安装后需重启电脑"],
    },
    {
      title: "基本操作",
      codes: [
        { label: "进入默认发行版", code: "wsl" },
        { label: "进入指定发行版", code: "wsl -d <distro>" },
        { label: "以指定用户进入", code: "wsl -u root" },
        { label: "退出 WSL", code: "exit" },
      ],
    },
    {
      title: "管理发行版",
      codes: [
        { label: "列出已安装", code: "wsl --list --verbose" },
        { label: "设置默认发行版", code: "wsl --set-default <distro>" },
        { label: "关闭指定发行版", code: "wsl --terminate <distro>" },
        { label: "关闭所有", code: "wsl --shutdown" },
        { label: "卸载发行版", code: "wsl --unregister <distro>" },
        { label: "导出备份", code: "wsl --export <distro> backup.tar" },
        { label: "导入恢复", code: "wsl --import <distro> <install-path> backup.tar" },
      ],
    },
    {
      title: "WSL 版本",
      codes: [
        { label: "查看 WSL 版本", code: "wsl --version" },
        { label: "设置默认版本为 WSL 2", code: "wsl --set-default-version 2" },
        { label: "转换现有发行版版本", code: "wsl --set-version <distro> 2" },
      ],
    },
    {
      title: "文件访问",
      codes: [
        { label: "Windows 访问 Linux 文件", code: "\\\\wsl$\\Ubuntu\\home\\user" },
        { label: "Linux 访问 Windows 文件", code: "cd /mnt/c/Users/你的用户名" },
        { label: "在资源管理器打开当前目录", code: "explorer.exe ." },
      ],
    },
    {
      title: "网络与端口",
      notes: [
        "WSL 2 的 localhost 可直接从 Windows 访问",
        "如遇端口问题，检查防火墙设置",
        "使用 ip addr 查看 WSL 内部 IP",
      ],
    },
  ],
};
