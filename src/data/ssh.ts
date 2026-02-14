import type { ToolGuide } from "../types";

export const ssh: ToolGuide = {
  id: "ssh",
  name: "SSH",
  description: "安全远程连接协议，服务器管理必备",
  icon: "🔐",
  tags: ["远程连接", "安全", "服务器"],
  officialUrl: "https://www.openssh.com",
  sections: [
    {
      title: "Windows 自带 SSH",
      notes: [
        "Windows 10/11 已内置 OpenSSH 客户端",
        "无需额外安装即可使用 ssh 命令",
      ],
      codes: [
        { label: "验证安装", code: "ssh -V" },
      ],
    },
    {
      title: "基本连接",
      codes: [
        { label: "连接服务器", code: "ssh user@hostname" },
        { label: "指定端口", code: "ssh -p 2222 user@hostname" },
        { label: "指定密钥", code: "ssh -i ~/.ssh/mykey user@hostname" },
      ],
    },
    {
      title: "密钥管理",
      codes: [
        { label: "生成 Ed25519 密钥（推荐）", code: 'ssh-keygen -t ed25519 -C "your@email.com"' },
        { label: "生成 RSA 密钥", code: "ssh-keygen -t rsa -b 4096" },
        { label: "查看公钥", code: "cat ~/.ssh/id_ed25519.pub" },
        { label: "复制公钥到服务器", code: "ssh-copy-id user@hostname" },
      ],
      notes: ["Windows 无 ssh-copy-id，可手动复制公钥到服务器 ~/.ssh/authorized_keys"],
    },
    {
      title: "SSH Config 配置",
      description: "编辑 ~/.ssh/config 简化连接",
      codes: [
        {
          label: "配置示例",
          code: "Host myserver\n  HostName 192.168.1.100\n  User root\n  Port 22\n  IdentityFile ~/.ssh/id_ed25519",
        },
        { label: "使用别名连接", code: "ssh myserver" },
      ],
    },
    {
      title: "端口转发",
      codes: [
        {
          label: "本地转发（访问远程服务）",
          code: "ssh -L 8080:localhost:3000 user@hostname\n# 本地 8080 → 远程 3000",
        },
        {
          label: "远程转发（暴露本地服务）",
          code: "ssh -R 9090:localhost:3000 user@hostname\n# 远程 9090 → 本地 3000",
        },
      ],
    },
    {
      title: "文件传输 (SCP / SFTP)",
      codes: [
        { label: "上传文件", code: "scp file.txt user@hostname:/path/" },
        { label: "下载文件", code: "scp user@hostname:/path/file.txt ." },
        { label: "上传目录", code: "scp -r folder/ user@hostname:/path/" },
        { label: "交互式 SFTP", code: "sftp user@hostname" },
      ],
    },
  ],
};
